/** Full-screen death overlay with a respawn button. */
export class DeathScreen {
    overlay;
    visible = false;
    constructor(onRespawn) {
        this.overlay = document.createElement('div');
        Object.assign(this.overlay.style, {
            position: 'fixed',
            inset: '0',
            background: 'rgba(120,0,0,0.45)',
            display: 'none',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            zIndex: '50',
        });
        const title = document.createElement('div');
        title.textContent = 'You Died';
        Object.assign(title.style, {
            color: '#fff',
            font: 'bold 48px monospace',
            textShadow: '2px 2px 0 #000',
        });
        const button = document.createElement('button');
        button.textContent = 'Respawn';
        Object.assign(button.style, {
            font: 'bold 20px monospace',
            padding: '12px 28px',
            cursor: 'pointer',
            background: '#6a8f4f',
            color: '#fff',
            border: '3px solid #2b2b2b',
            borderRadius: '4px',
        });
        button.addEventListener('click', () => onRespawn());
        this.overlay.appendChild(title);
        this.overlay.appendChild(button);
        document.body.appendChild(this.overlay);
    }
    get isShown() {
        return this.visible;
    }
    show() {
        if (this.visible)
            return;
        this.visible = true;
        this.overlay.style.display = 'flex';
        if (document.pointerLockElement)
            document.exitPointerLock();
    }
    hide() {
        this.visible = false;
        this.overlay.style.display = 'none';
    }
}
