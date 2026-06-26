/**
 * Drives a FixedTimestepLoop from requestAnimationFrame.
 * Returns a stop() function. Caps the per-frame delta at 0.25s so a tab
 * regaining focus does not dump a huge elapsed time into the simulation.
 */
export function startRafLoop(loop) {
    let last = performance.now();
    let running = true;
    const frame = (now) => {
        if (!running)
            return;
        const elapsed = Math.min((now - last) / 1000, 0.25);
        last = now;
        loop.advance(elapsed);
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    return () => {
        running = false;
    };
}
