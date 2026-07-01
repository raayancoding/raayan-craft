/**
 * Gamepad / controller support. Polls the Gamepad API each frame and feeds
 * inputs into the InputManager so the rest of the game works identically.
 *
 * Standard mapping (Xbox-style):
 *   Left stick  → Move (WASD)
 *   Right stick → Look (mouse delta)
 *   A (0)       → Jump (Space)
 *   X (2)       → Break / Attack (left click)
 *   B (1)       → Place / Use (right click)
 *   Y (3)       → Craft menu (E)
 *   LB (4)      → Sprint (Shift)
 *   RB (5)      → Hotbar cycle
 *   LT (6)      → Hotbar prev
 *   RT (7)      → Hotbar next
 *   D-pad       → Hotbar slots 1-4
 *   Start (9)   → Save (K)
 *   Back (8)    → Pause / menu
 */
export class GamepadController {
    input;
    enabled = false;
    // Sticks
    leftX = 0;
    leftY = 0;
    rightX = 0;
    rightY = 0;
    // Deadzone
    deadzone = 0.15;
    // Button edge detection (track previous frame)
    prevButtons = new Map();
    // Track which stick-simulated keys we own (so we only delete what we added)
    ownedKeys = new Set();
    // Hotbar cycling
    hotbarTimer = 0;
    hotbarCooldown = 0.2;
    // Look sensitivity
    lookSens = 0.04;
    // Joystick look smoothing
    lookSmoothX = 0;
    lookSmoothY = 0;
    // Notification
    notifEl = null;
    constructor(input) {
        this.input = input;
        window.addEventListener('gamepadconnected', (e) => {
            this.showNotification(`Controller connected: ${e.gamepad.id}`);
        });
        window.addEventListener('gamepaddisconnected', () => {
            this.showNotification('Controller disconnected');
            this.releaseAll();
        });
    }
    showNotification(msg) {
        if (!this.notifEl) {
            this.notifEl = document.createElement('div');
            Object.assign(this.notifEl.style, {
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'rgba(0,0,0,0.8)',
                color: '#fff',
                padding: '16px 28px',
                borderRadius: '8px',
                font: 'bold 16px monospace',
                zIndex: '100',
                textAlign: 'center',
                pointerEvents: 'none',
                transition: 'opacity 0.5s',
            });
            document.body.appendChild(this.notifEl);
        }
        this.notifEl.textContent = msg;
        this.notifEl.style.opacity = '1';
        clearTimeout(this._notifTimer);
        this._notifTimer = setTimeout(() => {
            if (this.notifEl) this.notifEl.style.opacity = '0';
        }, 2500);
    }
    /** Call once per frame (from the update loop). */
    update(dt) {
        const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
        const gp = gamepads[0]; // Use first connected gamepad
        if (!gp) {
            if (this.enabled) {
                this.enabled = false;
                this.releaseAll();
            }
            return;
        }
        this.enabled = true;
        // --- Sticks ---
        this.leftX = this.applyDeadzone(gp.axes[0] || 0);
        this.leftY = this.applyDeadzone(gp.axes[1] || 0);
        this.rightX = this.applyDeadzone(gp.axes[2] || 0);
        this.rightY = this.applyDeadzone(gp.axes[3] || 0);
        // --- Left stick → WASD keys (only add/delete keys WE own) ---
        this.setStickKey('KeyW', this.leftY < -0.3);
        this.setStickKey('KeyS', this.leftY > 0.3);
        this.setStickKey('KeyA', this.leftX < -0.3);
        this.setStickKey('KeyD', this.leftX > 0.3);
        // --- Right stick → mouse delta ---
        this.lookSmoothX += this.rightX * this.lookSens * 60 * dt;
        this.lookSmoothY += this.rightY * this.lookSens * 60 * dt;
        const lookDx = Math.round(this.lookSmoothX);
        const lookDy = Math.round(this.lookSmoothY);
        if (lookDx !== 0 || lookDy !== 0) {
            this.input.mouseDx += lookDx;
            this.input.mouseDy += lookDy;
            this.lookSmoothX -= lookDx;
            this.lookSmoothY -= lookDy;
        }
        // --- Buttons (edge-triggered) ---
        const btn = (i) => (gp.buttons[i] && gp.buttons[i].pressed) ? 1 : 0;
        const pressed = (i) => btn(i) === 1 && this.prevButtons.get(i) !== 1;
        const released = (i) => btn(i) === 0 && this.prevButtons.get(i) === 1;
        const held = (i) => btn(i) === 1;
        // A (0) → Jump
        if (pressed(0)) this.input.keys.add('Space');
        if (released(0)) this.input.keys.delete('Space');
        // X (2) → Break / left click
        if (pressed(2)) {
            this.input.buttonsDown.add(0);
            this.input.clicks.push('left');
        }
        if (released(2)) this.input.buttonsDown.delete(0);
        // B (1) → Place / right click
        if (pressed(1)) {
            this.input.buttonsDown.add(2);
            this.input.clicks.push('right');
        }
        if (released(1)) this.input.buttonsDown.delete(2);
        // Y (3) → Craft (E)
        if (pressed(3)) {
            this.input.keys.add('KeyE');
            setTimeout(() => this.input.keys.delete('KeyE'), 80);
        }
        // LB (4) → Sprint (Shift)
        if (held(4)) this.input.keys.add('ShiftLeft');
        if (!held(4)) this.input.keys.delete('ShiftLeft');
        // Start (9) → Save (K)
        if (pressed(9)) {
            this.input.keys.add('KeyK');
            setTimeout(() => this.input.keys.delete('KeyK'), 80);
        }
        // Back (8) → menu toggle (Escape)
        if (pressed(8)) {
            this.input.keys.add('Escape');
            setTimeout(() => this.input.keys.delete('Escape'), 80);
        }
        // --- D-pad → Hotbar slots 1-4 ---
        if (pressed(12)) this.selectSlot(0); // D-pad up → slot 1
        if (pressed(13)) this.selectSlot(1); // D-pad down → slot 2
        if (pressed(14)) this.selectSlot(2); // D-pad left → slot 3
        if (pressed(15)) this.selectSlot(3); // D-pad right → slot 4
        // RB (5) → cycle hotbar forward
        if (pressed(5)) {
            this.hotbarTimer += dt;
            if (this.hotbarTimer >= this.hotbarCooldown) {
                this.hotbarTimer = 0;
                this.input.wheel += 120;
            }
        }
        // LT (6) → hotbar prev, RT (7) → hotbar next
        if (held(6)) {
            this.hotbarTimer += dt;
            if (this.hotbarTimer >= this.hotbarCooldown) {
                this.hotbarTimer = 0;
                this.input.wheel -= 120;
            }
        }
        if (held(7)) {
            this.hotbarTimer += dt;
            if (this.hotbarTimer >= this.hotbarCooldown) {
                this.hotbarTimer = 0;
                this.input.wheel += 120;
            }
        }
        if (!held(5) && !held(6) && !held(7)) {
            this.hotbarTimer = this.hotbarCooldown; // ready for next press
        }
        // Save previous frame
        for (let i = 0; i < gp.buttons.length; i++) {
            this.prevButtons.set(i, btn(i));
        }
    }
    applyDeadzone(v) {
        return Math.abs(v) < this.deadzone ? 0 : v;
    }
    setStickKey(code, active) {
        if (active) {
            if (!this.input.keys.has(code)) {
                this.ownedKeys.add(code);
            }
            this.input.keys.add(code);
        } else if (this.ownedKeys.has(code)) {
            this.input.keys.delete(code);
            this.ownedKeys.delete(code);
        }
    }
    selectSlot(idx) {
        this.input.keys.add(`Digit${idx + 1}`);
        setTimeout(() => this.input.keys.delete(`Digit${idx + 1}`), 80);
    }
    releaseAll() {
        for (const code of this.ownedKeys) {
            this.input.keys.delete(code);
        }
        this.ownedKeys.clear();
        this.input.buttonsDown.delete(0);
        this.input.buttonsDown.delete(2);
    }
}
