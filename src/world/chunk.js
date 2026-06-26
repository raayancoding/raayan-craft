import { BlockId } from './block.js';
import { CHUNK_X, CHUNK_Y, CHUNK_Z, CHUNK_VOLUME } from './constants.js';
/** Flat index within a chunk: x + z*X + y*(X*Z). */
export function blockIndex(x, y, z) {
    return x + z * CHUNK_X + y * CHUNK_X * CHUNK_Z;
}
/** A single chunk column: CHUNK_X * CHUNK_Y * CHUNK_Z blocks. */
export class Chunk {
    cx;
    cz;
    blocks = new Uint16Array(CHUNK_VOLUME); // 0 = Air
    dirty = true;
    constructor(cx, cz) {
        this.cx = cx;
        this.cz = cz;
    }
    inRange(x, y, z) {
        return x >= 0 && x < CHUNK_X && y >= 0 && y < CHUNK_Y && z >= 0 && z < CHUNK_Z;
    }
    get(x, y, z) {
        if (!this.inRange(x, y, z))
            return BlockId.Air;
        return this.blocks[blockIndex(x, y, z)];
    }
    set(x, y, z, id) {
        if (!this.inRange(x, y, z))
            return;
        this.blocks[blockIndex(x, y, z)] = id;
        this.dirty = true;
    }
}
