/**
 * Advances simulation in fixed `step` increments regardless of frame rate.
 * Leftover time is exposed to `render` as an interpolation alpha in [0, 1).
 */
export class FixedTimestepLoop {
    step;
    maxSubSteps;
    update;
    render;
    accumulator = 0;
    constructor(step, maxSubSteps, update, render) {
        this.step = step;
        this.maxSubSteps = maxSubSteps;
        this.update = update;
        this.render = render;
    }
    /** Advance by real elapsed seconds; returns the number of fixed steps run. */
    advance(elapsedSeconds) {
        this.accumulator += elapsedSeconds;
        let steps = 0;
        while (this.accumulator >= this.step && steps < this.maxSubSteps) {
            this.update(this.step);
            this.accumulator -= this.step;
            steps += 1;
        }
        // If we hit the clamp, drop the backlog so we don't spiral.
        if (steps === this.maxSubSteps && this.accumulator > this.step) {
            this.accumulator = 0;
        }
        this.render(this.accumulator / this.step);
        return steps;
    }
}
