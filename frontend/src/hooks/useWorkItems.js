import { useCallback, useEffect, useState } from "react";
import { getWorkItems } from "../services/workGalleryService";

export function useWorkItems() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const result = await getWorkItems();
        if (!cancelled) {
          setData([...result].sort((a, b) => a.order - b.order));
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [version]);

  const reload = useCallback(() => {
    setVersion((currentValue) => currentValue + 1);
  }, []);

  return { data, loading, error, reload };
}
