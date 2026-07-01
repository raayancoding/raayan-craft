/**
 * Mobile touch controls: virtual joystick, action buttons, swipe-to-look.
 * Detects touch devices and overlays controls on top of the game canvas.
 */
export class MobileControls {
    input;
    canvas;
    isMobile;
    // Joystick state
    joyX = 0;
    joyY = 0;
    joyTouchId = null;
    // Look state
    lookTouchId = null;
    lookDx = 0;
    lookDy = 0;
    lastLookX = 0;
    lastLookY = 0;
    // Buttons
    jumpDown = false;
    breakDown = false;
    placeDown = false;
    sprintDown = false;
    craftOpen = false;
    // Track keys we added via joystick so we don't delete keyboard keys
    joyOwnedKeys = new Set();
    // UI elements
    ui;
    constructor(input, canvas) {
        this.input = input;
        this.canvas = canvas;
        this.isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (this.isMobile) {
            this.ui = this.createUI();
            this.attachTouchHandlers();
            // Prevent default touch behaviors on canvas
            canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
            canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
        }
    }
    createUI() {
        const container = document.createElement('div');
        Object.assign(container.style, {
            position: 'fixed',
            inset: '0',
            pointerEvents: 'none',
            zIndex: '25',
            fontFamily: 'monospace',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            touchAction: 'none',
        });
        // Left side: joystick
        const joystick = this.createJoystick();
        container.appendChild(joystick);
        // Right side: action buttons
        const actions = this.createActionButtons();
        container.appendChild(actions);
        // Top: hotbar
        const hotbar = this.createMobileHotbar();
        container.appendChild(hotbar);
        // Top-right: craft/settings buttons
        const topBtns = this.createTopButtons();
        container.appendChild(topBtns);
        document.body.appendChild(container);
        return { container, joystick, actions, hotbar };
    }
    createJoystick() {
        const zone = document.createElement('div');
        Object.assign(zone.style, {
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            border: '3px solid rgba(255,255,255,0.3)',
            pointerEvents: 'auto',
            touchAction: 'none',
        });
        const knob = document.createElement('div');
        Object.assign(knob.style, {
            position: 'absolute',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.5)',
            border: '2px solid rgba(255,255,255,0.7)',
            left: '42px',
            top: '42px',
            transition: 'none',
        });
        zone.appendChild(knob);
        const maxDist = 42;
        let joyTouchId = null;
        let joyCenterX = 0;
        let joyCenterY = 0;
        zone.addEventListener('touchstart', (e) => {
            e.stopPropagation();
            const t = e.changedTouches[0];
            joyTouchId = t.identifier;
            const rect = zone.getBoundingClientRect();
            joyCenterX = rect.left + rect.width / 2;
            joyCenterY = rect.top + rect.height / 2;
        }, { passive: true });
        window.addEventListener('touchmove', (e) => {
            for (const t of e.changedTouches) {
                if (t.identifier === joyTouchId) {
                    let dx = t.clientX - joyCenterX;
                    let dy = t.clientY - joyCenterY;
                    const dist = Math.hypot(dx, dy);
                    if (dist > maxDist) {
                        dx = dx / dist * maxDist;
                        dy = dy / dist * maxDist;
                    }
                    knob.style.left = `${42 + dx}px`;
                    knob.style.top = `${42 + dy}px`;
                    this.joyX = dx / maxDist;
                    this.joyY = dy / maxDist;
                }
            }
        }, { passive: true });
        const resetJoy = (e) => {
            for (const t of e.changedTouches) {
                if (t.identifier === joyTouchId) {
                    joyTouchId = null;
                    knob.style.left = '42px';
                    knob.style.top = '42px';
                    this.joyX = 0;
                    this.joyY = 0;
                }
            }
        };
        window.addEventListener('touchend', resetJoy, { passive: true });
        window.addEventListener('touchcancel', resetJoy, { passive: true });
        return zone;
    }
    createActionButtons() {
        const container = document.createElement('div');
        Object.assign(container.style, {
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            pointerEvents: 'auto',
        });
        const makeBtn = (label, color, onDown, onUp) => {
            const btn = document.createElement('div');
            btn.textContent = label;
            Object.assign(btn.style, {
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: color,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                font: 'bold 14px monospace',
                textShadow: '1px 1px 0 #000',
                border: '3px solid rgba(255,255,255,0.4)',
                touchAction: 'none',
                userSelect: 'none',
            });
            btn.addEventListener('touchstart', (e) => { e.stopPropagation(); onDown(); btn.style.opacity = '0.7'; }, { passive: true });
            btn.addEventListener('touchend', (e) => { e.stopPropagation(); onUp(); btn.style.opacity = '1'; }, { passive: true });
            btn.addEventListener('touchcancel', (e) => { onUp(); btn.style.opacity = '1'; }, { passive: true });
            return btn;
        };
        // Row 1: Jump
        const row1 = document.createElement('div');
        row1.style.display = 'flex';
        row1.style.gap = '10px';
        row1.appendChild(makeBtn('JUMP', 'rgba(100,180,100,0.7)',
            () => { this.jumpDown = true; this.input.keys.add('Space'); },
            () => { this.jumpDown = false; this.input.keys.delete('Space'); }
        ));
        container.appendChild(row1);
        // Row 2: Break, Place
        const row2 = document.createElement('div');
        row2.style.display = 'flex';
        row2.style.gap = '10px';
        row2.appendChild(makeBtn('MINE', 'rgba(200,80,80,0.7)',
            () => { this.breakDown = true; this.input.buttonsDown.add(0); this.input.clicks.push('left'); },
            () => { this.breakDown = false; this.input.buttonsDown.delete(0); }
        ));
        row2.appendChild(makeBtn('PLACE', 'rgba(80,80,200,0.7)',
            () => { this.placeDown = true; this.input.buttonsDown.add(2); this.input.clicks.push('right'); },
            () => { this.placeDown = false; this.input.buttonsDown.delete(2); }
        ));
        container.appendChild(row2);
        // Row 3: Sprint, Craft
        const row3 = document.createElement('div');
        row3.style.display = 'flex';
        row3.style.gap = '10px';
        row3.appendChild(makeBtn('SPRINT', 'rgba(200,180,60,0.7)',
            () => { this.sprintDown = true; this.input.keys.add('ShiftLeft'); },
            () => { this.sprintDown = false; this.input.keys.delete('ShiftLeft'); }
        ));
        row3.appendChild(makeBtn('CRAFT', 'rgba(160,100,200,0.7)',
            () => { this.craftOpen = true; this.input.keys.add('KeyE'); setTimeout(() => this.input.keys.delete('KeyE'), 100); },
            () => { this.craftOpen = false; }
        ));
        container.appendChild(row3);
        return container;
    }
    createMobileHotbar() {
        const bar = document.createElement('div');
        Object.assign(bar.style, {
            position: 'absolute',
            bottom: '180px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '4px',
            pointerEvents: 'auto',
        });
        for (let i = 0; i < 9; i++) {
            const slot = document.createElement('div');
            Object.assign(slot.style, {
                width: '48px',
                height: '48px',
                background: 'rgba(0,0,0,0.5)',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                font: 'bold 14px monospace',
                textShadow: '1px 1px 0 #000',
                touchAction: 'none',
            });
            slot.textContent = String(i + 1);
            const idx = i;
            slot.addEventListener('touchstart', (e) => {
                e.stopPropagation();
                // Select this hotbar slot
                this.input.keys.clear();
                this.input.keys.add(`Digit${idx + 1}`);
                setTimeout(() => this.input.keys.delete(`Digit${idx + 1}`), 50);
                // Highlight selected
                bar.querySelectorAll('div').forEach((s, j) => {
                    s.style.border = j === idx ? '2px solid #fff' : '2px solid rgba(255,255,255,0.3)';
                    s.style.background = j === idx ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.5)';
                });
            }, { passive: true });
            bar.appendChild(slot);
        }
        return bar;
    }
    createTopButtons() {
        const container = document.createElement('div');
        Object.assign(container.style, {
            position: 'absolute',
            top: '12px',
            left: '12px',
            display: 'flex',
            gap: '8px',
            pointerEvents: 'auto',
        });
        const makeSmallBtn = (label, color, action) => {
            const btn = document.createElement('div');
            btn.textContent = label;
            Object.assign(btn.style, {
                padding: '8px 14px',
                borderRadius: '6px',
                background: color,
                color: '#fff',
                font: 'bold 12px monospace',
                textShadow: '1px 1px 0 #000',
                border: '2px solid rgba(255,255,255,0.3)',
                touchAction: 'none',
                userSelect: 'none',
            });
            btn.addEventListener('touchstart', (e) => { e.stopPropagation(); action(); }, { passive: true });
            return btn;
        };
        container.appendChild(makeSmallBtn('SAVE', 'rgba(80,160,80,0.7)', () => {
            this.input.keys.add('KeyK');
            setTimeout(() => this.input.keys.delete('KeyK'), 100);
        }));
        return container;
    }
    attachTouchHandlers() {
        // Swipe-to-look on right half of screen
        this.canvas.addEventListener('touchstart', (e) => {
            for (const t of e.changedTouches) {
                if (t.clientX > window.innerWidth * 0.4 && this.lookTouchId === null) {
                    this.lookTouchId = t.identifier;
                    this.lastLookX = t.clientX;
                    this.lastLookY = t.clientY;
                    // Auto-lock for look
                    if (!this.input.locked) {
                        this.input._mobileOverride = true;
                        this.input.locked = true;
                    }
                }
            }
        }, { passive: true });
        this.canvas.addEventListener('touchmove', (e) => {
            for (const t of e.changedTouches) {
                if (t.identifier === this.lookTouchId) {
                    const dx = t.clientX - this.lastLookX;
                    const dy = t.clientY - this.lastLookY;
                    this.lookDx += dx * 2;
                    this.lookDy += dy * 2;
                    this.lastLookX = t.clientX;
                    this.lastLookY = t.clientY;
                }
            }
        }, { passive: true });
        const endLook = (e) => {
            for (const t of e.changedTouches) {
                if (t.identifier === this.lookTouchId) {
                    this.lookTouchId = null;
                }
            }
        };
        this.canvas.addEventListener('touchend', endLook, { passive: true });
        this.canvas.addEventListener('touchcancel', endLook, { passive: true });
    }
    /** Call each frame to feed mobile input into the InputManager. */
    update() {
        if (!this.isMobile) return;
        // Feed joystick as WASD keys
        const threshold = 0.2;
        const set = (code, active) => {
            if (active) {
                if (!this.input.keys.has(code)) this.joyOwnedKeys.add(code);
                this.input.keys.add(code);
            } else if (this.joyOwnedKeys.has(code)) {
                this.input.keys.delete(code);
                this.joyOwnedKeys.delete(code);
            }
        };
        set('KeyW', this.joyY < -threshold);
        set('KeyS', this.joyY > threshold);
        set('KeyA', this.joyX < -threshold);
        set('KeyD', this.joyX > threshold);
        // Feed look delta
        if (this.lookDx !== 0 || this.lookDy !== 0) {
            this.input.mouseDx += this.lookDx;
            this.input.mouseDy += this.lookDy;
            this.lookDx = 0;
            this.lookDy = 0;
        }
    }
    hide() {
        if (this.ui) this.ui.container.style.display = 'none';
    }
    show() {
        if (this.ui) this.ui.container.style.display = '';
    }
}
