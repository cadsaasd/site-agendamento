import { useEffect, useState } from "react";

const EMPTY = [];

/**
 * Fetches data whenever `key` changes. A null `key` skips the request.
 * `fetcher` receives the `key` and must be declared outside the component.
 */
export default function useRequest(key, fetcher) {
  const [result, setResult] = useState({ key: null, data: EMPTY, error: null });

  useEffect(() => {
    if (!key) return;

    let ignore = false;

    fetcher(key)
      .then((data) => {
        if (!ignore) setResult({ key, data, error: null });
      })
      .catch((error) => {
        if (!ignore) setResult({ key, data: EMPTY, error });
      });

    return () => {
      ignore = true;
    };
  }, [key, fetcher]);

  const isCurrent = Boolean(key) && result.key === key;

  return {
    data: isCurrent ? result.data : EMPTY,
    error: isCurrent ? result.error : null,
    isLoading: Boolean(key) && !isCurrent,
  };
}
