import { hash2, hash3, hashFloat } from '../core/math/rng.js';
function smooth(t) {
    return t * t * (3 - 2 * t);
}
function lerp(a, b, t) {
    return a + (b - a) * t;
}
/** 2D value noise in [0, 1), smooth and deterministic per (x, z, seed). */
export function valueNoise2(x, z, seed) {
    const x0 = Math.floor(x);
    const z0 = Math.floor(z);
    const fx = smooth(x - x0);
    const fz = smooth(z - z0);
    const n00 = hashFloat(hash2(x0, z0, seed));
    const n10 = hashFloat(hash2(x0 + 1, z0, seed));
    const n01 = hashFloat(hash2(x0, z0 + 1, seed));
    const n11 = hashFloat(hash2(x0 + 1, z0 + 1, seed));
    return lerp(lerp(n00, n10, fx), lerp(n01, n11, fx), fz);
}
/** 3D value noise in [0, 1). */
export function valueNoise3(x, y, z, seed) {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const z0 = Math.floor(z);
    const fx = smooth(x - x0);
    const fy = smooth(y - y0);
    const fz = smooth(z - z0);
    const c = (dx, dy, dz) => hashFloat(hash3(x0 + dx, y0 + dy, z0 + dz, seed));
    const x00 = lerp(c(0, 0, 0), c(1, 0, 0), fx);
    const x10 = lerp(c(0, 1, 0), c(1, 1, 0), fx);
    const x01 = lerp(c(0, 0, 1), c(1, 0, 1), fx);
    const x11 = lerp(c(0, 1, 1), c(1, 1, 1), fx);
    return lerp(lerp(x00, x10, fy), lerp(x01, x11, fy), fz);
}
/** Fractal Brownian motion over value noise; result normalized to [0, 1). */
export function fbm2(x, z, seed, octaves) {
    let amp = 1;
    let freq = 1;
    let sum = 0;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
        sum += amp * valueNoise2(x * freq, z * freq, seed + o * 1013);
        norm += amp;
        amp *= 0.5;
        freq *= 2;
    }
    return sum / norm;
}
