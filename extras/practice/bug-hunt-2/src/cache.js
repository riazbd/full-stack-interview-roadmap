// Small in-memory cache. It stores the promise, so callers that arrive
// together share one load.
export class Cache {
  #entries = new Map();
  #now;

  constructor(now = Date.now) {
    this.#now = now;
  }

  remember(key, ttlMs, load) {
    const hit = this.#entries.get(key);
    if (hit && hit.expiresAt > this.#now()) return hit.value;

    const value = load();
    this.#entries.set(key, { value, expiresAt: this.#now() + ttlMs });
    return value;
  }

  forget(key) {
    this.#entries.delete(key);
  }
}
