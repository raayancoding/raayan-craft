export const HOTBAR_SIZE = 9;
export const INVENTORY_SIZE = 36; // 27 main + 9 hotbar (slots 0..8 are the hotbar)
/**
 * Slot-based inventory with per-item stacking. Slots 0..HOTBAR_SIZE-1 are the
 * hotbar. All mutations keep counts >= 1 (empty slots are null).
 */
export class Inventory {
    registry;
    size;
    slots;
    selected = 0; // hotbar index 0..HOTBAR_SIZE-1
    constructor(registry, size = INVENTORY_SIZE) {
        this.registry = registry;
        this.size = size;
        this.slots = new Array(size).fill(null);
    }
    /** Add items, merging into existing stacks then empty slots. Returns leftover. */
    add(item, count) {
        const max = this.registry.maxStack(item);
        for (let i = 0; i < this.size && count > 0; i++) {
            const s = this.slots[i];
            if (s && s.item === item && s.count < max) {
                const moved = Math.min(max - s.count, count);
                s.count += moved;
                count -= moved;
            }
        }
        for (let i = 0; i < this.size && count > 0; i++) {
            if (this.slots[i] === null) {
                const moved = Math.min(max, count);
                this.slots[i] = { item, count: moved };
                count -= moved;
            }
        }
        return count;
    }
    /** Remove up to `count` from a slot; returns the amount actually removed. */
    removeFromSlot(i, count) {
        const s = this.slots[i];
        if (!s)
            return 0;
        const removed = Math.min(s.count, count);
        s.count -= removed;
        if (s.count <= 0)
            this.slots[i] = null;
        return removed;
    }
    count(item) {
        let total = 0;
        for (const s of this.slots)
            if (s && s.item === item)
                total += s.count;
        return total;
    }
    getStack(i) {
        return this.slots[i];
    }
    /** Replace all slots from a saved snapshot (clamped to this inventory's size). */
    load(slots) {
        for (let i = 0; i < this.size; i++) {
            const s = slots[i];
            this.slots[i] = s ? { item: s.item, count: s.count } : null;
        }
    }
    // --- Drag/drop primitives (held stack lives in the UI cursor) ---
    /** Remove and return the whole stack in a slot. */
    takeStack(i) {
        const s = this.slots[i];
        this.slots[i] = null;
        return s;
    }
    /** Take half (rounded up) of a slot's stack, leaving the rest. */
    splitStack(i) {
        const s = this.slots[i];
        if (!s)
            return null;
        const takeN = Math.ceil(s.count / 2);
        s.count -= takeN;
        if (s.count <= 0)
            this.slots[i] = null;
        return { item: s.item, count: takeN };
    }
    /**
     * Drop a held stack onto slot i: merge if same item (up to max), else swap.
     * Returns the new held stack (leftover after a merge, the swapped-out stack,
     * or null if fully placed).
     */
    placeStack(i, held) {
        const cur = this.slots[i];
        if (!cur) {
            this.slots[i] = held;
            return null;
        }
        if (cur.item === held.item) {
            const max = this.registry.maxStack(cur.item);
            const moved = Math.min(max - cur.count, held.count);
            cur.count += moved;
            held.count -= moved;
            return held.count > 0 ? held : null;
        }
        this.slots[i] = held;
        return cur;
    }
    // --- Hotbar ---
    selectHotbar(i) {
        if (i >= 0 && i < HOTBAR_SIZE)
            this.selected = i;
    }
    scrollHotbar(dir) {
        const step = dir > 0 ? 1 : -1;
        this.selected = (this.selected + step + HOTBAR_SIZE) % HOTBAR_SIZE;
    }
    selectedStack() {
        return this.slots[this.selected];
    }
}
