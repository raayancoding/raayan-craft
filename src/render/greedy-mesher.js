import { BlockId } from '../world/block.js';
import { CHUNK_X, CHUNK_Y, CHUNK_Z } from '../world/constants.js';
const FULL = { x: CHUNK_X, y: CHUNK_Y, z: CHUNK_Z };
const POS_FACE = [0, 3, 5]; // +X, +Y, +Z face indices per axis
const NEG_FACE = [1, 2, 4]; // -X, -Y, -Z
function same(a, b) {
    return a !== null && b !== null && a.faceIndex === b.faceIndex && a.tile === b.tile && a.dir === b.dir;
}
/**
 * Greedy Raayan mesher: merges coplanar same-tile faces into large quads,
 * drastically cutting triangle count vs. per-face culling. Reads neighbors
 * through getBlock (local coords, may be -1/dim for cross-chunk culling).
 * Output feeds the atlas-tiling shader (see Raayan-material.ts).
 */
export function greedyMeshChunk(getBlock, registry, layout, dims = FULL) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const tiles = [];
    const indices = [];
    const size = [dims.x, dims.y, dims.z];
    for (let d = 0; d < 3; d++) {
        const u = (d + 1) % 3;
        const v = (d + 2) % 3;
        const x = [0, 0, 0];
        const q = [0, 0, 0];
        q[d] = 1;
        const mask = new Array(size[u] * size[v]).fill(null);
        for (x[d] = -1; x[d] < size[d];) {
            // Build the mask for the plane between layer x[d] and x[d]+1.
            let n = 0;
            for (x[v] = 0; x[v] < size[v]; x[v]++) {
                for (x[u] = 0; x[u] < size[u]; x[u]++, n++) {
                    const a = getBlock(x[0], x[1], x[2]);
                    const bx = x[0] + q[0];
                    const by = x[1] + q[1];
                    const bz = x[2] + q[2];
                    const b = getBlock(bx, by, bz);
                    const drawA = a !== BlockId.Air && !registry.isOpaque(b) && a !== b;
                    const drawB = b !== BlockId.Air && !registry.isOpaque(a) && b !== a;
                    if (drawA) {
                        mask[n] = { faceIndex: POS_FACE[d], tile: registry.faceTile(a, POS_FACE[d]), dir: 1 };
                    }
                    else if (drawB) {
                        mask[n] = { faceIndex: NEG_FACE[d], tile: registry.faceTile(b, NEG_FACE[d]), dir: -1 };
                    }
                    else {
                        mask[n] = null;
                    }
                }
            }
            x[d]++;
            // Greedily merge rectangles in the mask and emit quads.
            n = 0;
            for (let j = 0; j < size[v]; j++) {
                for (let i = 0; i < size[u];) {
                    const c = mask[n];
                    if (c === null) {
                        i++;
                        n++;
                        continue;
                    }
                    let w = 1;
                    while (i + w < size[u] && same(mask[n + w], c))
                        w++;
                    let h = 1;
                    let done = false;
                    while (j + h < size[v] && !done) {
                        for (let k = 0; k < w; k++) {
                            if (!same(mask[n + k + h * size[u]], c)) {
                                done = true;
                                break;
                            }
                        }
                        if (!done)
                            h++;
                    }
                    emitQuad(positions, normals, uvs, tiles, indices, layout, x, u, v, d, i, j, w, h, c);
                    for (let l = 0; l < h; l++)
                        for (let k = 0; k < w; k++)
                            mask[n + k + l * size[u]] = null;
                    i += w;
                    n += w;
                }
            }
        }
    }
    return { positions, normals, uvs, tiles, indices };
}
const INSET = 0.0008; // shrink tile rect to avoid atlas bleeding when fract-tiling
function emitQuad(positions, normals, uvs, tiles, indices, layout, x, u, v, d, i, j, w, h, c) {
    const base = [0, 0, 0];
    base[d] = x[d];
    base[u] = i;
    base[v] = j;
    const du = [0, 0, 0];
    du[u] = w;
    const dv = [0, 0, 0];
    dv[v] = h;
    const n = positions.length / 3;
    // Four corners: base, base+du, base+du+dv, base+dv
    positions.push(base[0], base[1], base[2], base[0] + du[0], base[1] + du[1], base[2] + du[2], base[0] + du[0] + dv[0], base[1] + du[1] + dv[1], base[2] + du[2] + dv[2], base[0] + dv[0], base[1] + dv[1], base[2] + dv[2]);
    const nx = d === 0 ? c.dir : 0;
    const ny = d === 1 ? c.dir : 0;
    const nz = d === 2 ? c.dir : 0;
    for (let k = 0; k < 4; k++)
        normals.push(nx, ny, nz);
    // UV in tile units so the shader fract-tiles each block.
    uvs.push(0, 0, w, 0, w, h, 0, h);
    const r = layout.tileUVRect(c.tile);
    for (let k = 0; k < 4; k++)
        tiles.push(r.u0 + INSET, r.v0 + INSET, r.u1 - INSET, r.v1 - INSET);
    // Wind so the triangle faces outward along the normal direction.
    if (c.dir > 0) {
        indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    else {
        indices.push(n, n + 2, n + 1, n, n + 3, n + 2);
    }
}
