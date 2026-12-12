import { useCallback, useEffect, useState } from 'react';
import { isAbortError } from '../api/http';

interface Settled<T> {
  fetcher: (signal: AbortSignal) => Promise<T>;
  reloadKey: number;
  data: T | null;
  error: Error | null;
}

export interface FetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  reload: () => void;
}

export function useFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>): FetchResult<T> {
  const [reloadKey, setReloadKey] = useState(0);
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetcher(controller.signal)
      .then((data) => setSettled({ fetcher, reloadKey, data, error: null }))
      .catch((err: unknown) => {
        if (isAbortError(err)) return; // requête obsolète : on ignore
        setSettled({
          fetcher,
          reloadKey,
          data: null,
          error: err instanceof Error ? err : new Error('Erreur inconnue'),
        });
      });

    return () => controller.abort();
  }, [fetcher, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  // "loading" est DÉRIVÉ : tant que le résultat reçu ne correspond pas à la requête courante
  const current = settled !== null && settled.fetcher === fetcher && settled.reloadKey === reloadKey;
  return {
    data: current ? settled.data : null,
    error: current ? settled.error : null,
    loading: !current,
    reload,
  };
}