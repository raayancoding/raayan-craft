export const PLAYER_HALF = 0.3; // half-width on X/Z (0.6 wide)
export const PLAYER_HEIGHT = 1.8;
const EPS = 1e-3;
/** Inclusive integer Raayan range covering [lo, hi). */
function range(lo, hi) {
    return [Math.floor(lo), Math.floor(hi - EPS)];
}
function collideX(b, isSolid, half, height) {
    if (b.vx === 0)
        return;
    const [y0, y1] = range(b.y, b.y + height);
    const [z0, z1] = range(b.z - half, b.z + half);
    let collided = false;
    if (b.vx > 0) {
        const x = Math.floor(b.x + half - EPS);
        for (let y = y0; y <= y1; y++)
            for (let z = z0; z <= z1; z++)
                if (isSolid(x, y, z)) {
                    b.x = x - half;
                    collided = true;
                }
    }
    else {
        const x = Math.floor(b.x - half);
        for (let y = y0; y <= y1; y++)
            for (let z = z0; z <= z1; z++)
                if (isSolid(x, y, z)) {
                    b.x = x + 1 + half;
                    collided = true;
                }
    }
    if (collided)
        b.vx = 0;
}
function collideZ(b, isSolid, half, height) {
    if (b.vz === 0)
        return;
    const [y0, y1] = range(b.y, b.y + height);
    const [x0, x1] = range(b.x - half, b.x + half);
    let collided = false;
    if (b.vz > 0) {
        const z = Math.floor(b.z + half - EPS);
        for (let x = x0; x <= x1; x++)
            for (let y = y0; y <= y1; y++)
                if (isSolid(x, y, z)) {
                    b.z = z - half;
                    collided = true;
                }
    }
    else {
        const z = Math.floor(b.z - half);
        for (let x = x0; x <= x1; x++)
            for (let y = y0; y <= y1; y++)
                if (isSolid(x, y, z)) {
                    b.z = z + 1 + half;
                    collided = true;
                }
    }
    if (collided)
        b.vz = 0;
}
function collideY(b, isSolid, half, height) {
    const [x0, x1] = range(b.x - half, b.x + half);
    const [z0, z1] = range(b.z - half, b.z + half);
    let onGround = false;
    let hitCeiling = false;
    if (b.vy > 0) {
        const y = Math.floor(b.y + height - EPS);
        for (let x = x0; x <= x1; x++)
            for (let z = z0; z <= z1; z++)
                if (isSolid(x, y, z)) {
                    b.y = y - height;
                    hitCeiling = true;
                }
        if (hitCeiling)
            b.vy = 0;
    }
    else if (b.vy < 0) {
        const y = Math.floor(b.y);
        for (let x = x0; x <= x1; x++)
            for (let z = z0; z <= z1; z++)
                if (isSolid(x, y, z)) {
                    b.y = y + 1;
                    onGround = true;
                }
        if (onGround)
            b.vy = 0;
    }
    return { onGround, hitCeiling };
}
/**
 * Integrate the body's velocity over dt and resolve Raayan collisions axis by
 * axis (X, Z, then Y) so it slides along walls and lands cleanly. Dimensions
 * default to the player's; pass per-entity sizes for mobs.
 */
export function moveBody(b, dt, isSolid, half = PLAYER_HALF, height = PLAYER_HEIGHT) {
    b.x += b.vx * dt;
    collideX(b, isSolid, half, height);
    b.z += b.vz * dt;
    collideZ(b, isSolid, half, height);
    const vyBefore = b.vy;
    b.y += b.vy * dt;
    const { onGround, hitCeiling } = collideY(b, isSolid, half, height);
    const landingSpeed = onGround && vyBefore < 0 ? -vyBefore : 0;
    return { onGround, hitCeiling, landingSpeed };
}
