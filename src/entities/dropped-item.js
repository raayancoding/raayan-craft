let nextId = 1;
const GRAVITY = 28;
const SIZE = 0.25; // half-extent used for ground rest
export function createDroppedItem(item, count, x, y, z) {
    return { id: nextId++, item, count, x, y, z, vy: 2, age: 0 };
}
/** Advance a dropped item: gravity until it rests on a solid block. */
export function updateDroppedItem(d, dt, isSolid) {
    d.age += dt;
    d.vy = Math.max(d.vy - GRAVITY * dt, -40);
    let ny = d.y + d.vy * dt;
    // Rest on the block directly below the item's lower edge.
    const bx = Math.floor(d.x);
    const bz = Math.floor(d.z);
    const below = Math.floor(ny - SIZE);
    if (d.vy < 0 && isSolid(bx, below, bz)) {
        ny = below + 1 + SIZE;
        d.vy = 0;
    }
    d.y = ny;
}
const PICKUP_DELAY = 0.5;
const PICKUP_RADIUS = 1.4;
/** True if the player (feet center px,py,pz) is close enough to collect this item. */
export function canPickup(d, px, py, pz) {
    if (d.age < PICKUP_DELAY)
        return false;
    const dx = d.x - px;
    const dy = d.y - (py + 0.9); // aim at the player's torso
    const dz = d.z - pz;
    return dx * dx + dy * dy + dz * dz <= PICKUP_RADIUS * PICKUP_RADIUS;
}
