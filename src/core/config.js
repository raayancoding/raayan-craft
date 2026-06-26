/** Shared engine constants. Gameplay tuning lives here so it is easy to find. */
export const CONFIG = {
    /** Fixed simulation step in seconds (60 Hz). */
    SIM_STEP: 1 / 60,
    /** Max simulation sub-steps per frame (spiral-of-death guard). */
    MAX_SUB_STEPS: 5,
    /** Free-fly camera units per second (debug). */
    FLY_SPEED: 12,
    /** Mouse-look sensitivity (radians per pixel). */
    LOOK_SENSITIVITY: 0.0025,
    /** Player physics. */
    GRAVITY: 28,
    TERMINAL_VELOCITY: 50,
    JUMP_SPEED: 9,
    WALK_SPEED: 4.5,
    SPRINT_SPEED: 7,
    /** Camera height above the player's feet. */
    EYE_HEIGHT: 1.62,
    /** Block interaction reach in world units. */
    REACH: 6,
    /** Vertical FOV in degrees. */
    FOV: 75,
    /** Near / far render planes. */
    NEAR: 0.1,
    FAR: 1000,
};
