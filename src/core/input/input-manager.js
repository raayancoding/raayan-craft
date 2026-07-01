export class InputManager {
    canvas;
    keys = new Set();
    mouseDx = 0;
    mouseDy = 0;
    locked = false;
    clicks = [];
    buttonsDown = new Set();
    wheel = 0;
    constructor(canvas) {
        this.canvas = canvas;
    }
    attach() {
        window.addEventListener('keydown', this.onKeyDown);
        window.addEventListener('keyup', this.onKeyUp);
        window.addEventListener('blur', this.reset);
        this.canvas.addEventListener('click', this.requestLock);
        this.canvas.addEventListener('mousedown', this.onMouseDown);
        window.addEventListener('mouseup', this.onMouseUp);
        this.canvas.addEventListener('contextmenu', this.onContextMenu);
        window.addEventListener('wheel', this.onWheel, { passive: true });
        document.addEventListener('pointerlockchange', this.onLockChange);
        document.addEventListener('mousemove', this.onMouseMove);
    }
    detach() {
        window.removeEventListener('keydown', this.onKeyDown);
        window.removeEventListener('keyup', this.onKeyUp);
        window.removeEventListener('blur', this.reset);
        this.canvas.removeEventListener('click', this.requestLock);
        this.canvas.removeEventListener('mousedown', this.onMouseDown);
        window.removeEventListener('mouseup', this.onMouseUp);
        this.canvas.removeEventListener('contextmenu', this.onContextMenu);
        window.removeEventListener('wheel', this.onWheel);
        document.removeEventListener('pointerlockchange', this.onLockChange);
        document.removeEventListener('mousemove', this.onMouseMove);
    }
    /** Returns mouse-button presses since the last call and clears the queue. */
    consumeClicks() {
        const c = this.clicks;
        this.clicks = [];
        return c;
    }
    /** Returns the accumulated wheel direction since last call (-1/0/+1) and resets. */
    consumeWheel() {
        const w = this.wheel;
        this.wheel = 0;
        return w === 0 ? 0 : Math.sign(w);
    }
    /** Whether a mouse button is currently held (0 = left, 2 = right). */
    isMouseDown(button) {
        return this.buttonsDown.has(button);
    }
    /** Drop all held keys, pending mouse motion, queued clicks, and held buttons. */
    reset = () => {
        this.keys.clear();
        this.mouseDx = 0;
        this.mouseDy = 0;
        this.clicks = [];
        this.buttonsDown.clear();
    };
    onMouseDown = (e) => {
        if (!this.locked)
            return; // first click only acquires the lock
        this.buttonsDown.add(e.button);
        if (e.button === 0)
            this.clicks.push('left');
        else if (e.button === 2)
            this.clicks.push('right');
    };
    onMouseUp = (e) => this.buttonsDown.delete(e.button);
    onContextMenu = (e) => e.preventDefault();
    onWheel = (e) => {
        this.wheel += e.deltaY;
    };
    isDown(code) {
        return this.keys.has(code);
    }
    get isLocked() {
        return this.locked;
    }
    /** Returns accumulated mouse movement since the last call and resets it. */
    consumeMouseDelta() {
        const d = { dx: this.mouseDx, dy: this.mouseDy };
        this.mouseDx = 0;
        this.mouseDy = 0;
        return d;
    }
    onKeyDown = (e) => this.keys.add(e.code);
    onKeyUp = (e) => this.keys.delete(e.code);
    requestLock = () => this.canvas.requestPointerLock();
    onLockChange = () => {
        this.locked = document.pointerLockElement === this.canvas;
        // Leaving pointer lock (Esc / Alt-Tab) should not leave keys stuck down.
        if (!this.locked)
            this.reset();
    };
    onMouseMove = (e) => {
        // Accept mouse movement even without pointer lock (for mobile touch look)
        if (!this.locked && !this._mobileOverride)
            return;
        this.mouseDx += e.movementX;
        this.mouseDy += e.movementY;
    };
}
