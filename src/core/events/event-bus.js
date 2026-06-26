/**
 * Minimal typed pub/sub. `Events` maps an event name to its payload type.
 * Use `void` as a payload type for events that carry no data.
 */
export class EventBus {
    handlers = new Map();
    on(event, handler) {
        let set = this.handlers.get(event);
        if (!set) {
            set = new Set();
            this.handlers.set(event, set);
        }
        set.add(handler);
    }
    off(event, handler) {
        this.handlers.get(event)?.delete(handler);
    }
    once(event, handler) {
        const wrapper = (payload) => {
            this.off(event, wrapper);
            handler(payload);
        };
        this.on(event, wrapper);
    }
    emit(event, payload) {
        const set = this.handlers.get(event);
        if (!set)
            return;
        // Copy to a snapshot so handlers may unsubscribe during dispatch.
        for (const handler of [...set]) {
            handler(payload);
        }
    }
}
