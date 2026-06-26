/** A small transient toast (e.g. "Saved") in the corner. */
export class SaveToast {
    el;
    timer = 0;
    constructor() {
        this.el = document.createElement('div');
        Object.assign(this.el.style, {
            position: 'fixed',
            top: '12px',
            right: '12px',
            padding: '6px 12px',
            background: 'rgba(0,0,0,0.6)',
            color: '#fff',
            font: '13px monospace',
            borderRadius: '4px',
            opacity: '0',
            transition: 'opacity 0.3s',
            zIndex: '60',
            pointerEvents: 'none',
        });
        document.body.appendChild(this.el);
    }
    show(text) {
        this.el.textContent = text;
        this.el.style.opacity = '1';
        if (this.timer)
            window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => {
            this.el.style.opacity = '0';
        }, 1400);
    }
}
