import { blockIndex } from '../world/chunk.js';
import { World } from '../world/world.js';
import { CHUNK_X, CHUNK_Z } from '../world/constants.js';
/**
 * Records player block edits as per-chunk deltas (chunkKey -> localIndex -> id),
 * independent of chunk load/unload. On load, deltas are overlaid onto freshly
 * regenerated terrain so only changes are persisted.
 */
export class EditLog {
    edits = new Map();
    static local(w, size) {
        return ((w % size) + size) % size;
    }
    record(wx, wy, wz, id) {
        const cx = World.toChunkCoord(wx);
        const cz = World.toChunkCoord(wz);
        const key = `${cx},${cz}`;
        const idx = blockIndex(EditLog.local(wx, CHUNK_X), wy, EditLog.local(wz, CHUNK_Z));
        let m = this.edits.get(key);
        if (!m) {
            m = new Map();
            this.edits.set(key, m);
        }
        m.set(idx, id);
    }
    /** Overlay this chunk's recorded edits onto its (already generated) blocks. */
    applyTo(chunk) {
        const m = this.edits.get(`${chunk.cx},${chunk.cz}`);
        if (!m)
            return;
        for (const [idx, id] of m)
            chunk.blocks[idx] = id;
        chunk.dirty = true;
    }
    get chunkCount() {
        return this.edits.size;
    }
    toJSON() {
        const out = [];
        for (const [key, m] of this.edits)
            out.push([key, [...m.entries()]]);
        return out;
    }
    static fromJSON(data) {
        const log = new EditLog();
        for (const [key, entries] of data)
            log.edits.set(key, new Map(entries));
        return log;
    }
}
