import { ToolType } from '../items/item.js';
/** Melee damage (half-hearts) for the held tool (undefined = fist). */
export function attackDamage(tool) {
    if (!tool)
        return 1;
    if (tool.type === ToolType.Sword)
        return [0, 4, 5, 6, 7, 8][tool.tier] ?? 4;
    if (tool.type === ToolType.Axe)
        return [0, 3, 4, 5, 6, 9][tool.tier] ?? 3;
    return 1;
}
export function rayAABB(ox, oy, oz, dx, dy, dz, box) {
    let tmin = -Infinity;
    let tmax = Infinity;
    const slab = (o, d, lo, hi) => {
        if (Math.abs(d) < 1e-9)
            return o >= lo && o <= hi;
        const t1 = (lo - o) / d;
        const t2 = (hi - o) / d;
        tmin = Math.max(tmin, Math.min(t1, t2));
        tmax = Math.min(tmax, Math.max(t1, t2));
        return true;
    };
    if (!slab(ox, dx, box.minX, box.maxX))
        return null;
    if (!slab(oy, dy, box.minY, box.maxY))
        return null;
    if (!slab(oz, dz, box.minZ, box.maxZ))
        return null;
    if (tmax < 0 || tmin > tmax)
        return null;
    return tmin >= 0 ? tmin : tmax >= 0 ? 0 : null;
}
