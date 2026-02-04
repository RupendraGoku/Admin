import { useEffect, useRef, useState } from "react";
import { getCache, setCache } from "../services/cache/queryCache";

const STALE_TIME = 30_000; // 30 seconds

export function useCachedQuery({
  key,
  queryFn,
  enabled = true,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const cached = getCache(key);
    const now = Date.now();

    // ✅ Serve cached data immediately
    if (cached?.data) {
      setData(cached.data);
      setLoading(false);

      // Background refetch if stale
      if (now - cached.timestamp < STALE_TIME) {
        return;
      }
    }

    // Deduplicate in-flight requests
    if (cached?.promise) {
      cached.promise
        .then((res) => mounted.current && setData(res))
        .catch((err) => mounted.current && setError(err));
      return;
    }

    setLoading(true);

    const promise = queryFn()
      .then((res) => {
        setCache(key, {
          data: res,
          timestamp: Date.now(),
          promise: null,
        });
        if (mounted.current) setData(res);
        return res;
      })
      .catch((err) => {
        if (mounted.current) setError(err);
        throw err;
      })
      .finally(() => {
        if (mounted.current) setLoading(false);
      });

    setCache(key, {
      data: cached?.data || null,
      timestamp: cached?.timestamp || 0,
      promise,
    });
  }, [key, queryFn, enabled]);

  return { data, loading, error };
}
