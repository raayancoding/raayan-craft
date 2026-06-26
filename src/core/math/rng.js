/** Mulberry32 — small, fast, deterministic PRNG. */
export class Rng {
    state;
    constructor(seed) {
        // Force to uint32 and avoid a zero state.
        this.state = (seed >>> 0) || 0x9e3779b9;
    }
    next() {
        this.state = (this.state + 0x6d2b79f5) >>> 0;
        let t = this.state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    nextInt(minInclusive, maxInclusive) {
        return minInclusive + Math.floor(this.next() * (maxInclusive - minInclusive + 1));
    }
}
/** Deterministic hash of a 2D integer coordinate + seed, returned as a uint32. */
export function hash2(x, y, seed) {
    let h = (seed >>> 0) ^ Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1);
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    h = Math.imul(h ^ (h >>> 13), 0x297a2d39);
    return (h ^ (h >>> 16)) >>> 0;
}
/** Deterministic hash of a 3D integer coordinate + seed, returned as a uint32. */
export function hash3(x, y, z, seed) {
    let h = (seed >>> 0) ^
        Math.imul(x | 0, 0x27d4eb2d) ^
        Math.imul(y | 0, 0x165667b1) ^
        Math.imul(z | 0, 0x9e3779b1);
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    h = Math.imul(h ^ (h >>> 13), 0x297a2d39);
    return (h ^ (h >>> 16)) >>> 0;
}
/** uint32 hash as a float in [0, 1). */
export function hashFloat(h) {
    return (h >>> 0) / 4294967296;
}
