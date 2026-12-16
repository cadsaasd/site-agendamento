import { useEffect, useState } from "react";

import { getMockAvailableDates } from "../../mocks/appointment";

export default function useAvailableDates(serviceIds = []) {
  const [result, setResult] = useState({
    requestKey: null,
    dates: [],
    error: null,
  });

  const requestKey = serviceIds.length ? serviceIds.join(",") : null;

  useEffect(() => {
    if (!requestKey) return;

    let ignore = false;

    async function loadDates() {
      try {
        const selectedIds = requestKey.split(",").map(Number);

        // TODO(API): Integrate with the available dates endpoint.
        // GET /api/appointments/available-dates/
        // Params: { service_ids: selectedIds }

        const data = await Promise.resolve(getMockAvailableDates());

        if (!ignore) {
          setResult({
            requestKey,
            dates: data,
            error: null,
          });
        }
      } catch (err) {
        if (!ignore) {
          setResult({
            requestKey,
            dates: [],
            error: err,
          });
        }
      }
    }

    loadDates();

    return () => {
      ignore = true;
    };
  }, [requestKey]);

  const hasServices = Boolean(requestKey);
  const isCurrentResult = result.requestKey === requestKey;

  return {
    dates: hasServices && isCurrentResult ? result.dates : [],

    isLoading: hasServices && !isCurrentResult,

    error: hasServices && isCurrentResult ? result.error : null,
  };
}
