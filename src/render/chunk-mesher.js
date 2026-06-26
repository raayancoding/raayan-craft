import { BlockId } from '../world/block.js';
import { CHUNK_X, CHUNK_Y, CHUNK_Z } from '../world/constants.js';
/**
 * Face order matches block.ts tile convention: [+X, -X, -Y, +Y, -Z, +Z].
 * Corners are [A, B, C, D] = [base, base+u, base+v, base+u+v] with u x v = n,
 * so that the index pattern [0,1,2, 2,1,3] winds CCW (outward) for every face.
 */
const FACES = [
    { n: [1, 0, 0], c: [[1, 0, 0], [1, 1, 0], [1, 0, 1], [1, 1, 1]] }, // +X
    { n: [-1, 0, 0], c: [[0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1]] }, // -X
    { n: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1]] }, // -Y
    { n: [0, 1, 0], c: [[0, 1, 0], [0, 1, 1], [1, 1, 0], [1, 1, 1]] }, // +Y
    { n: [0, 0, -1], c: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 0]] }, // -Z
    { n: [0, 0, 1], c: [[0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]] }, // +Z
];
// UV per corner [A, B, C, D].
const UV = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
];
const FULL = { x: CHUNK_X, y: CHUNK_Y, z: CHUNK_Z };
/**
 * Face-culling mesher. Emits a face when the current block is non-air and the
 * neighbor in that direction does NOT hide it (neighbor is non-opaque), with
 * internal faces between identical non-opaque blocks culled.
 */
export function meshChunk(getBlock, registry, layout, dims = FULL) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    for (let y = 0; y < dims.y; y++) {
        for (let z = 0; z < dims.z; z++) {
            for (let x = 0; x < dims.x; x++) {
                const id = getBlock(x, y, z);
                if (id === BlockId.Air)
                    continue;
                for (let f = 0; f < 6; f++) {
                    const face = FACES[f];
                    const neighbor = getBlock(x + face.n[0], y + face.n[1], z + face.n[2]);
                    if (registry.isOpaque(neighbor))
                        continue; // hidden behind an opaque neighbor
                    if (id === neighbor)
                        continue; // internal face between identical non-opaque blocks
                    const rect = layout.tileUVRect(registry.faceTile(id, f));
                    const base = positions.length / 3;
                    for (let i = 0; i < 4; i++) {
                        const corner = face.c[i];
                        positions.push(x + corner[0], y + corner[1], z + corner[2]);
                        normals.push(face.n[0], face.n[1], face.n[2]);
                        const cu = UV[i][0];
                        const cv = UV[i][1];
                        uvs.push(rect.u0 + cu * (rect.u1 - rect.u0), rect.v0 + cv * (rect.v1 - rect.v0));
                    }
                    indices.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
                }
            }
        }
    }
    return { positions, normals, uvs, indices };
}
