/** A thin progress bar shown under the crosshair while mining a block. */
export class MiningProgress {
    bar;
    fill;
    constructor() {
        this.bar = document.createElement('div');
        Object.assign(this.bar.style, {
            position: 'fixed',
            top: 'calc(50% + 16px)',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '120px',
            height: '8px',
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid #000',
            borderRadius: '2px',
            display: 'none',
            zIndex: '15',
            pointerEvents: 'none',
        });
        this.fill = document.createElement('div');
        Object.assign(this.fill.style, {
            height: '100%',
            width: '0%',
            background: '#e0e0e0',
        });
        this.bar.appendChild(this.fill);
        document.body.appendChild(this.bar);
    }
    update(fraction) {
        if (fraction <= 0) {
            this.bar.style.display = 'none';
            return;
        }
        this.bar.style.display = 'block';
        this.fill.style.width = `${Math.min(100, fraction * 100)}%`;
    }
}
