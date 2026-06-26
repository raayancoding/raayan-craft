import { createDroppedItem, updateDroppedItem, canPickup } from './dropped-item.js';
/** Owns all dropped items: spawns, updates physics, and pickups into inventory. */
export class ItemEntityManager {
    items = [];
    spawn(item, count, x, y, z) {
        const d = createDroppedItem(item, count, x, y, z);
        this.items.push(d);
        return d;
    }
    /** Update physics + pickups. Returns the ids removed this tick (for the renderer). */
    update(dt, isSolid, player, inventory) {
        const removed = [];
        for (let i = this.items.length - 1; i >= 0; i--) {
            const d = this.items[i];
            updateDroppedItem(d, dt, isSolid);
            if (canPickup(d, player.x, player.y, player.z)) {
                const leftover = inventory.add(d.item, d.count);
                if (leftover === 0) {
                    this.items.splice(i, 1);
                    removed.push(d.id);
                }
                else {
                    d.count = leftover; // partial pickup; rest stays on the ground
                }
            }
        }
        return removed;
    }
}
