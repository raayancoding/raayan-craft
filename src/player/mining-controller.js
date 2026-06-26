import { BlockId } from '../world/block.js';
import { breakTime, dropFor, isBreakable } from '../items/mining.js';
/** Accumulates mining progress on the targeted block and breaks it on completion. */
export class MiningController {
    world;
    getTool;
    onEdit;
    onDrop;
    targetKey = null;
    progress = 0; // seconds accumulated
    required = 0; // seconds needed
    constructor(world, getTool, onEdit, onDrop) {
        this.world = world;
        this.getTool = getTool;
        this.onEdit = onEdit;
        this.onDrop = onDrop;
    }
    /** Progress fraction [0,1] of the current dig, 0 when not mining. */
    get fraction() {
        return this.required > 0 && isFinite(this.required) ? Math.min(1, this.progress / this.required) : 0;
    }
    reset() {
        this.targetKey = null;
        this.progress = 0;
        this.required = 0;
    }
    update(dt, mining, hit) {
        if (!mining || !hit) {
            this.reset();
            return;
        }
        const block = this.world.getBlock(hit.x, hit.y, hit.z);
        if (!isBreakable(block)) {
            this.reset();
            return;
        }
        const key = `${hit.x},${hit.y},${hit.z}`;
        if (key !== this.targetKey) {
            this.targetKey = key;
            this.progress = 0;
        }
        const tool = this.getTool();
        this.required = breakTime(block, tool);
        this.progress += dt;
        if (this.progress >= this.required) {
            this.world.setBlock(hit.x, hit.y, hit.z, BlockId.Air);
            this.onEdit(hit.x, hit.y, hit.z);
            const drop = dropFor(block, tool);
            if (drop !== null)
                this.onDrop(drop, hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
            this.reset();
        }
    }
}
