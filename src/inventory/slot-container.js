// --- Shared slot operations over a plain array (used by Inventory + CraftingGrid) ---
export function takeFrom(slots, i) {
    const s = slots[i];
    slots[i] = null;
    return s;
}
export function splitAt(slots, i) {
    const s = slots[i];
    if (!s)
        return null;
    const takeN = Math.ceil(s.count / 2);
    s.count -= takeN;
    if (s.count <= 0)
        slots[i] = null;
    return { item: s.item, count: takeN };
}
export function placeInto(slots, i, held, registry) {
    const cur = slots[i];
    if (!cur) {
        slots[i] = held;
        return null;
    }
    if (cur.item === held.item) {
        const max = registry.maxStack(cur.item);
        const moved = Math.min(max - cur.count, held.count);
        cur.count += moved;
        held.count -= moved;
        return held.count > 0 ? held : null;
    }
    slots[i] = held;
    return cur;
}
