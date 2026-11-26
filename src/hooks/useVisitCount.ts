import { useEffect, useState } from 'react';

const FALLBACK_BASE = 400;
const LOCAL_COUNT_KEY = 'jc-local-visits-v2';
const SESSION_FLAG = 'jc-visit-counted-v2';

const NUMBER_FORMATTER = new Intl.NumberFormat('en-US');

export function useVisitCount() {
  const [count, setCount] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem(LOCAL_COUNT_KEY));
      return Number.isFinite(saved) && saved >= FALLBACK_BASE ? saved : FALLBACK_BASE;
    } catch {
      return FALLBACK_BASE;
    }
  });
  const [source, setSource] = useState<'live' | 'local'>('local');

  useEffect(() => {
    let active = true;
    const alreadyCounted = (() => {
      try {
        return window.sessionStorage.getItem(SESSION_FLAG) === '1';
      } catch {
        return false;
      }
    })();

    const endpoint = alreadyCounted
      ? 'https://api.counterapi.dev/v1/justine-casiano-portfolio-v1/visits'
      : 'https://api.counterapi.dev/v1/justine-casiano-portfolio-v1/visits/up';

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3500);

    fetch(endpoint, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('non-ok'))))
      .then((data: { count?: number }) => {
        if (!active || typeof data?.count !== 'number') return;
        const normalized = Math.max(data.count + FALLBACK_BASE, FALLBACK_BASE);
        setCount(normalized);
        setSource('live');
        try {
          window.sessionStorage.setItem(SESSION_FLAG, '1');
          window.localStorage.setItem(LOCAL_COUNT_KEY, String(normalized));
        } catch {
          // ignore
        }
      })
      .catch(() => {
        if (!active) return;
        if (!alreadyCounted) {
          setCount((prev) => {
            const next = prev + 1;
            try {
              window.sessionStorage.setItem(SESSION_FLAG, '1');
              window.localStorage.setItem(LOCAL_COUNT_KEY, String(next));
            } catch {
              // ignore
            }
            return next;
          });
        }
      })
      .finally(() => {
        window.clearTimeout(timeout);
      });

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  // Formats cleanly with standard thousand separators: 400, 1,000, 1,000,000
  const formatted = NUMBER_FORMATTER.format(count);
  return { count, formatted, source };
}
