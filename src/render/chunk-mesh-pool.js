/** Round-robins greedy-meshing requests across a small pool of Web Workers. */
export class ChunkMeshPool {
    workers = [];
    next = 0;
    nextId = 1;
    callbacks = new Map();
    constructor(count = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 4) - 2))) {
        for (let i = 0; i < count; i++) {
            const w = new Worker(new URL('./mesh.worker.js', import.meta.url), { type: 'module' });
            w.onmessage = (e) => {
                const cb = this.callbacks.get(e.data.id);
                if (cb) {
                    this.callbacks.delete(e.data.id);
                    cb(e.data);
                }
            };
            this.workers.push(w);
        }
    }
    request(req, onResult) {
        const id = this.nextId++;
        this.callbacks.set(id, onResult);
        const w = this.workers[this.next];
        this.next = (this.next + 1) % this.workers.length;
        const message = { id, ...req };
        w.postMessage(message, [req.padded.buffer]);
    }
}
