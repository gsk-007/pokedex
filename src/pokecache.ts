type CacheEntry<T> = {
    createdAt: number;
    val: T;
};

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    add<T>(key: string, val: T): void {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val,
        });
    }

    get<T>(key: string): T | undefined {
        const item = this.#cache.get(key);
        if (item != undefined) {
            return item.val;
        }
        return undefined;
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval);
    }

    #reap() {
        for (const [key, value] of this.#cache) {
            const time = Date.now() - this.#interval;
            if (value.createdAt < time) {
                this.#cache.delete(key);
            }
        }
    }
}
