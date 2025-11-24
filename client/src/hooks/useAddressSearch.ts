import { useEffect, useMemo, useRef, useState } from 'react';

import type { Address } from '@/types/address';

const MIN_QUERY_LENGTH = 3;
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8080';

type Status = 'idle' | 'loading' | 'error';

export const useAddressSearch = (query: string) => {
  const [results, setResults] = useState<Address[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const trimmedQuery = query.trim();

  useEffect(() => {
    if (trimmedQuery.length < MIN_QUERY_LENGTH) {
      controllerRef.current?.abort();
      setResults([]);
      setStatus('idle');
      setError(null);
      return;
    }

    setStatus('loading');
    setError(null);
    const controller = new AbortController();
    controllerRef.current?.abort();
    controllerRef.current = controller;

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL.replace(/\/$/, '')}/search/${encodeURIComponent(trimmedQuery)}`,
          {
            signal: controller.signal,
          },
        );
        if (!response.ok) {
          throw new Error('Unable to fetch addresses. Please try again.');
        }
        const payload = (await response.json()) as Address[];
        setResults(payload);
        setStatus('idle');
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return;
        }
        setStatus('error');
        setResults([]);
        setError((err as Error).message ?? 'Something went wrong');
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmedQuery]);

  return useMemo(
    () => ({
      results,
      status,
      error,
      minQuery: MIN_QUERY_LENGTH,
    }),
    [results, status, error],
  );
};

