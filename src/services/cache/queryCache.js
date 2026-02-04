// src/services/cache/queryCache.js

const cache = new Map();

/**
 * Cache entry:
 * {
 *   data: any,
 *   timestamp: number,
 *   promise: Promise | null
 * }
 */

export async function queryCache(
  key,
  fetcher,
  { ttl = 30_000 } = {}
) {
  const now = Date.now();
  const cached = cache.get(key);

  // 1️⃣ Fresh cache → return immediately
  if (cached?.data && now - cached.timestamp < ttl) {
    return cached.data;
  }

  // 2️⃣ If request already in flight → reuse it
  if (cached?.promise) {
    return cached.promise;
  }

  // 3️⃣ Stale cache → return stale data + background refetch
  if (cached?.data) {
    backgroundRefetch(key, fetcher);
    return cached.data;
  }

  // 4️⃣ No cache → fetch now
  const promise = fetcher()
    .then((data) => {
      cache.set(key, {
        data,
        timestamp: Date.now(),
        promise: null,
      });
      return data;
    })
    .catch((err) => {
      cache.delete(key);
      throw err;
    });

  cache.set(key, {
    data: null,
    timestamp: 0,
    promise,
  });

  return promise;
}

/* -----------------------------
   Background Refetch (Safe)
------------------------------ */
function backgroundRefetch(key, fetcher) {
  const existing = cache.get(key);

  if (existing?.promise) return;

  const promise = fetcher()
    .then((data) => {
      cache.set(key, {
        data,
        timestamp: Date.now(),
        promise: null,
      });
    })
    .catch(() => {
      // silent fail → keep stale data
      cache.set(key, {
        ...existing,
        promise: null,
      });
    });

  cache.set(key, {
    ...existing,
    promise,
  });
}

/* -----------------------------
   Cache Control
------------------------------ */
export function invalidateCache(prefix) {
  for (const key of cache.keys()) {
    if (key.startsWith(prefix)) {
      cache.delete(key);
    }
  }
}
