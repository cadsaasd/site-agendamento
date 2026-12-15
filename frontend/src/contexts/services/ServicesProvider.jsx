import { useCallback, useEffect, useMemo, useState } from "react";

import ServicesContext from "./ServicesContext";
import { getServiceCategories } from "../../services/services";

export function ServicesProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getServiceCategories();

        if (!ignore) {
          setCategories(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const value = useMemo(
    () => ({
      categories,
      isLoading,
      error,
      refetch,
    }),
    [categories, isLoading, error, refetch],
  );

  return (
    <ServicesContext.Provider value={value}>
      {children}
    </ServicesContext.Provider>
  );
}
