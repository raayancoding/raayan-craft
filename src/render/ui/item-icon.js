import { TILE_PAINTERS } from '../texture-atlas.js';
const cache = new Map();
/** Returns a data-URL PNG of a single atlas tile, cached by (tile,size). */
export function itemIconDataUrl(tile, size = 48) {
    const key = `${tile}:${size}`;
    const hit = cache.get(key);
    if (hit)
        return hit;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx)
        return '';
    ctx.imageSmoothingEnabled = false;
    TILE_PAINTERS[tile](ctx, size);
    const url = canvas.toDataURL();
    cache.set(key, url);
    return url;
}
