import { Vec3 } from '../core/math/vec3.js';
const PITCH_LIMIT = Math.PI / 2 - 0.001;
/** Pure: fold a mouse delta into yaw/pitch, clamping pitch to just under +/- 90deg. */
export function applyLook(yaw, pitch, dx, dy, sensitivity) {
    const nextYaw = yaw - dx * sensitivity;
    let nextPitch = pitch - dy * sensitivity;
    nextPitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, nextPitch));
    return { yaw: nextYaw, pitch: nextPitch };
}
/**
 * Pure: horizontal movement direction (unit length) from key state + yaw.
 * Built from the camera's own basis so movement matches the look direction:
 *   forward = (-sin(yaw), -cos(yaw))   (same as PlayerController.getRay)
 *   right   = ( cos(yaw), -sin(yaw))   (90deg clockwise from forward)
 */
export function moveVector(input, yaw) {
    const f = (input.forward ? 1 : 0) - (input.back ? 1 : 0);
    const r = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    if (f === 0 && r === 0)
        return new Vec3(0, 0, 0);
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    const x = -sin * f + cos * r;
    const z = -cos * f - sin * r;
    return new Vec3(x, 0, z).normalize();
}
