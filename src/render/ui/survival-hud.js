function heartPath(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(s / 2, s * 0.85);
    ctx.bezierCurveTo(s * 0.02, s * 0.52, s * 0.18, s * 0.08, s / 2, s * 0.34);
    ctx.bezierCurveTo(s * 0.82, s * 0.08, s * 0.98, s * 0.52, s / 2, s * 0.85);
    ctx.closePath();
}
function drumstickPath(ctx, s) {
    ctx.beginPath();
    ctx.ellipse(s * 0.42, s * 0.4, s * 0.3, s * 0.26, -0.5, 0, Math.PI * 2);
    ctx.closePath();
}
const cache = new Map();
function icon(kind, color, path) {
    const key = `${kind}:${color}`;
    const hit = cache.get(key);
    if (hit)
        return hit;
    const s = 18;
    const canvas = document.createElement('canvas');
    canvas.width = s;
    canvas.height = s;
    const ctx = canvas.getContext('2d');
    // Empty/background outline.
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    path(ctx, s);
    ctx.fill();
    if (kind !== 'empty') {
        ctx.save();
        if (kind === 'half') {
            ctx.beginPath();
            ctx.rect(0, 0, s / 2, s);
            ctx.clip();
        }
        ctx.fillStyle = color;
        path(ctx, s);
        ctx.fill();
        ctx.restore();
    }
    const url = canvas.toDataURL();
    cache.set(key, url);
    return url;
}
/** Health hearts (left) and hunger drumsticks (right), above the hotbar. */
export class SurvivalHud {
    hearts = [];
    food = [];
    constructor() {
        const bar = document.createElement('div');
        Object.assign(bar.style, {
            position: 'fixed',
            bottom: '72px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '480px',
            display: 'flex',
            justifyContent: 'space-between',
            zIndex: '18',
            pointerEvents: 'none',
        });
        const left = document.createElement('div');
        const right = document.createElement('div');
        for (const row of [left, right])
            Object.assign(row.style, { display: 'flex', gap: '1px' });
        for (let i = 0; i < 10; i++) {
            const h = document.createElement('img');
            h.style.width = '18px';
            h.style.height = '18px';
            this.hearts.push(h);
            left.appendChild(h);
        }
        for (let i = 0; i < 10; i++) {
            const f = document.createElement('img');
            f.style.width = '18px';
            f.style.height = '18px';
            this.food.push(f);
            right.appendChild(f);
        }
        bar.appendChild(left);
        bar.appendChild(right);
        document.body.appendChild(bar);
    }
    kindFor(value, index) {
        const full = (index + 1) * 2;
        if (value >= full)
            return 'full';
        if (value === full - 1)
            return 'half';
        return 'empty';
    }
    update(state) {
        for (let i = 0; i < 10; i++) {
            this.hearts[i].src = icon(this.kindFor(state.health, i), '#e23636', heartPath);
            this.food[i].src = icon(this.kindFor(state.hunger, i), '#b5651d', drumstickPath);
        }
    }
}
