const SAVE_KEY = 'world';
const VERSION = 1;
/** Persists/loads a single world snapshot via a KVStore. */
export class SaveManager {
    store;
    constructor(store) {
        this.store = store;
    }
    async save(data) {
        await this.store.put(SAVE_KEY, { version: VERSION, ...data });
    }
    async load() {
        const data = await this.store.get(SAVE_KEY);
        if (!data || data.version !== VERSION)
            return null;
        return data;
    }
}
