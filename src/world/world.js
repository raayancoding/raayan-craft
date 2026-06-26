import { Chunk } from './chunk.js';
import { BlockId } from './block.js';
import { CHUNK_X, CHUNK_Z } from './constants.js';
export class World {
    chunks = new Map();
    static toChunkCoord(world) {
        return Math.floor(world / CHUNK_X);
    }
    static toLocalCoord(world) {
        return ((world % CHUNK_X) + CHUNK_X) % CHUNK_X;
    }
    static key(cx, cz) {
        return `${cx},${cz}`;
    }
    get chunkCount() {
        return this.chunks.size;
    }
    getChunk(cx, cz) {
        return this.chunks.get(World.key(cx, cz));
    }
    getOrCreateChunk(cx, cz) {
        const k = World.key(cx, cz);
        let c = this.chunks.get(k);
        if (!c) {
            c = new Chunk(cx, cz);
            this.chunks.set(k, c);
        }
        return c;
    }
    forEachChunk(fn) {
        for (const chunk of this.chunks.values())
            fn(chunk);
    }
    hasChunk(cx, cz) {
        return this.chunks.has(World.key(cx, cz));
    }
    removeChunk(cx, cz) {
        this.chunks.delete(World.key(cx, cz));
    }
    getBlock(x, y, z) {
        const c = this.getChunk(World.toChunkCoord(x), World.toChunkCoord(z));
        if (!c)
            return BlockId.Air;
        return c.get(((x % CHUNK_X) + CHUNK_X) % CHUNK_X, y, ((z % CHUNK_Z) + CHUNK_Z) % CHUNK_Z);
    }
    setBlock(x, y, z, id) {
        const c = this.getOrCreateChunk(World.toChunkCoord(x), World.toChunkCoord(z));
        c.set(((x % CHUNK_X) + CHUNK_X) % CHUNK_X, y, ((z % CHUNK_Z) + CHUNK_Z) % CHUNK_Z, id);
    }
}
