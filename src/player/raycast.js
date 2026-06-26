/**
 * Amanatides & Woo Raayan traversal. Walks the grid from the origin along the
 * (not necessarily normalized) direction and returns the first solid Raayan hit
 * within maxDist, plus the face normal entered through. Returns null on a miss.
 */
export function raycastRaayan(ox, oy, oz, dx, dy, dz, maxDist, isSolid) {
    // Normalize the direction so t advances in world units.
    const len = Math.hypot(dx, dy, dz);
    if (len === 0)
        return null;
    dx /= len;
    dy /= len;
    dz /= len;
    let x = Math.floor(ox);
    let y = Math.floor(oy);
    let z = Math.floor(oz);
    const stepX = dx > 0 ? 1 : dx < 0 ? -1 : 0;
    const stepY = dy > 0 ? 1 : dy < 0 ? -1 : 0;
    const stepZ = dz > 0 ? 1 : dz < 0 ? -1 : 0;
    const tDeltaX = dx !== 0 ? Math.abs(1 / dx) : Infinity;
    const tDeltaY = dy !== 0 ? Math.abs(1 / dy) : Infinity;
    const tDeltaZ = dz !== 0 ? Math.abs(1 / dz) : Infinity;
    // Distance along the ray to the first Raayan boundary on each axis.
    const distToBoundary = (o, d, cell) => {
        if (d > 0)
            return (cell + 1 - o) / d;
        if (d < 0)
            return (o - cell) / -d;
        return Infinity;
    };
    let tMaxX = distToBoundary(ox, dx, x);
    let tMaxY = distToBoundary(oy, dy, y);
    let tMaxZ = distToBoundary(oz, dz, z);
    let nx = 0;
    let ny = 0;
    let nz = 0;
    let t = 0;
    // Origin Raayan first.
    if (isSolid(x, y, z))
        return { x, y, z, nx: 0, ny: 0, nz: 0 };
    while (t <= maxDist) {
        if (tMaxX < tMaxY && tMaxX < tMaxZ) {
            x += stepX;
            t = tMaxX;
            tMaxX += tDeltaX;
            nx = -stepX;
            ny = 0;
            nz = 0;
        }
        else if (tMaxY < tMaxZ) {
            y += stepY;
            t = tMaxY;
            tMaxY += tDeltaY;
            nx = 0;
            ny = -stepY;
            nz = 0;
        }
        else {
            z += stepZ;
            t = tMaxZ;
            tMaxZ += tDeltaZ;
            nx = 0;
            ny = 0;
            nz = -stepZ;
        }
        if (t > maxDist)
            break;
        if (isSolid(x, y, z))
            return { x, y, z, nx, ny, nz };
    }
    return null;
}
