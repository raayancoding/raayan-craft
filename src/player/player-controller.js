import { applyLook, moveVector } from './look.js';
import { moveBody } from './physics.js';
import { CONFIG } from '../core/config.js';
import { Vec3 } from '../core/math/vec3.js';
/** First-person walking controller: gravity, collision, jump, sprint, mouse-look. */
export class PlayerController {
    camera;
    input;
    world;
    registry;
    body;
    yaw = 0;
    pitch = 0;
    onGround = false;
    /** Downward speed at the instant of the last landing (0 otherwise). */
    lastLandingSpeed = 0;
    constructor(camera, input, world, registry, spawn) {
        this.camera = camera;
        this.input = input;
        this.world = world;
        this.registry = registry;
        this.body = { x: spawn.x, y: spawn.y, z: spawn.z, vx: 0, vy: 0, vz: 0 };
    }
    isSolid = (x, y, z) => this.registry.isSolid(this.world.getBlock(x, y, z));
    update(dt) {
        if (this.input.isLocked) {
            const { dx, dy } = this.input.consumeMouseDelta();
            const look = applyLook(this.yaw, this.pitch, dx, dy, CONFIG.LOOK_SENSITIVITY);
            this.yaw = look.yaw;
            this.pitch = look.pitch;
        }
        const dir = moveVector({
            forward: this.input.isDown('KeyW') || this.input.isDown('ArrowUp'),
            back: this.input.isDown('KeyS') || this.input.isDown('ArrowDown'),
            left: this.input.isDown('KeyA') || this.input.isDown('ArrowLeft'),
            right: this.input.isDown('KeyD') || this.input.isDown('ArrowRight'),
        }, this.yaw);
        const speed = this.input.isDown('ShiftLeft') ? CONFIG.SPRINT_SPEED : CONFIG.WALK_SPEED;
        this.body.vx = dir.x * speed;
        this.body.vz = dir.z * speed;
        if (this.onGround && this.input.isDown('Space')) {
            this.body.vy = CONFIG.JUMP_SPEED;
        }
        this.body.vy = Math.max(this.body.vy - CONFIG.GRAVITY * dt, -CONFIG.TERMINAL_VELOCITY);
        const res = moveBody(this.body, dt, this.isSolid);
        this.onGround = res.onGround;
        this.lastLandingSpeed = res.landingSpeed;
        this.camera.position.set(this.body.x, this.body.y + CONFIG.EYE_HEIGHT, this.body.z);
        this.camera.rotation.order = 'YXZ';
        this.camera.rotation.y = this.yaw;
        this.camera.rotation.x = this.pitch;
    }
    serialize() {
        return { x: this.body.x, y: this.body.y, z: this.body.z, yaw: this.yaw, pitch: this.pitch };
    }
    restore(state) {
        this.setPosition(state.x, state.y, state.z);
        this.yaw = state.yaw;
        this.pitch = state.pitch;
    }
    /** Teleport the player (e.g. on respawn), clearing velocity. */
    setPosition(x, y, z) {
        this.body.x = x;
        this.body.y = y;
        this.body.z = z;
        this.body.vx = 0;
        this.body.vy = 0;
        this.body.vz = 0;
        this.lastLandingSpeed = 0;
    }
    /** Ray from the eye along the look direction (matches the camera orientation). */
    getRay() {
        const origin = new Vec3(this.body.x, this.body.y + CONFIG.EYE_HEIGHT, this.body.z);
        const cosP = Math.cos(this.pitch);
        const dir = new Vec3(-Math.sin(this.yaw) * cosP, Math.sin(this.pitch), -Math.cos(this.yaw) * cosP);
        return { origin, dir };
    }
}
