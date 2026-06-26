import { World } from './world.js';
const NEIGHBORS = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
];
/**
 * Streams chunks in/out around the player: generates missing chunks within
 * `radius` (a few per update to avoid hitching), reseams neighbor meshes, and
 * unloads chunks beyond `radius + 1`.
 */
export class ChunkManager {
    world;
    generator;
    renderer;
    radius;
    editLog;
    budget;
    constructor(world, generator, renderer, radius, editLog, budget = 3) {
        this.world = world;
        this.generator = generator;
        this.renderer = renderer;
        this.radius = radius;
        this.editLog = editLog;
        this.budget = budget;
    }
    loadChunk(cx, cz) {
        const chunk = this.world.getOrCreateChunk(cx, cz);
        this.generator.generate(chunk);
        this.editLog.applyTo(chunk); // overlay persisted player edits
        this.renderer.rebuildChunk(cx, cz);
        chunk.dirty = false;
        // Reseam loaded neighbors now that this chunk's blocks exist (meshing is async).
        for (const [dx, dz] of NEIGHBORS) {
            if (this.world.hasChunk(cx + dx, cz + dz))
                this.renderer.rebuildChunk(cx + dx, cz + dz);
        }
    }
    /** Generate/unload around (px,pz). Loads at most `budget` chunks this call. */
    update(px, pz) {
        const pcx = World.toChunkCoord(px);
        const pcz = World.toChunkCoord(pz);
        const needed = [];
        for (let dz = -this.radius; dz <= this.radius; dz++) {
            for (let dx = -this.radius; dx <= this.radius; dx++) {
                const cx = pcx + dx;
                const cz = pcz + dz;
                if (!this.world.hasChunk(cx, cz))
                    needed.push({ cx, cz, d: dx * dx + dz * dz });
            }
        }
        needed.sort((a, b) => a.d - b.d);
        for (const { cx, cz } of needed.slice(0, this.budget))
            this.loadChunk(cx, cz);
        const maxD = this.radius + 1;
        const remove = [];
        this.world.forEachChunk((c) => {
            if (Math.abs(c.cx - pcx) > maxD || Math.abs(c.cz - pcz) > maxD)
                remove.push([c.cx, c.cz]);
        });
        for (const [cx, cz] of remove) {
            this.renderer.removeChunk(cx, cz);
            this.world.removeChunk(cx, cz);
        }
    }
    /** Generate the whole radius at once (used at spawn) regardless of budget. */
    generateInitial(px, pz) {
        const saved = this.budget;
        this.budget = (2 * this.radius + 1) * (2 * this.radius + 1);
        this.update(px, pz);
        this.budget = saved;
    }
}
