import { BlockId } from '../world/block.js';
import { PLAYER_HALF, PLAYER_HEIGHT } from './physics.js';
/** The cell adjacent to a hit face — where a placed block goes. */
export function placementCell(hit) {
    return { x: hit.x + hit.nx, y: hit.y + hit.ny, z: hit.z + hit.nz };
}
/** Does the player's AABB overlap the unit Raayan at (cx,cy,cz)? */
export function aabbOverlapsCell(b, cx, cy, cz) {
    return (b.x - PLAYER_HALF < cx + 1 &&
        b.x + PLAYER_HALF > cx &&
        b.y < cy + 1 &&
        b.y + PLAYER_HEIGHT > cy &&
        b.z - PLAYER_HALF < cz + 1 &&
        b.z + PLAYER_HALF > cz);
}
/** Handles right-click block placement against the targeted face. (Breaking lives in MiningController.) */
export class Interaction {
    world;
    bridge;
    onEdit;
    constructor(world, bridge, onEdit) {
        this.world = world;
        this.bridge = bridge;
        this.onEdit = onEdit;
    }
    process(clicks, hit, body) {
        if (!hit || clicks.length === 0)
            return;
        for (const click of clicks) {
            if (click !== 'right')
                continue;
            const block = this.bridge.selectedPlaceBlock();
            if (block === null)
                continue;
            const c = placementCell(hit);
            if (c.y < 0)
                continue;
            if (aabbOverlapsCell(body, c.x, c.y, c.z))
                continue; // don't entomb the player
            if (this.world.getBlock(c.x, c.y, c.z) !== BlockId.Air)
                continue;
            this.world.setBlock(c.x, c.y, c.z, block);
            this.onEdit(c.x, c.y, c.z);
            this.bridge.onBlockPlaced();
        }
    }
}
