import { useEffect, useState } from "react";

import { mockAvailableSlots } from "../../mocks/appointment";

export default function useAvailableSlots(date, serviceIds = []) {
  const [result, setResult] = useState({
    requestKey: null,
    slots: [],
    error: null,
  });

  const serviceIdsKey = serviceIds.length ? serviceIds.join(",") : null;
  const requestKey = date && serviceIdsKey ? `${serviceIdsKey}:${date}` : null;

  useEffect(() => {
    if (!requestKey) return;

    let ignore = false;

    async function loadSlots() {
      try {
        const [ids] = requestKey.split(":");
        const selectedIds = ids.split(",").map(Number);

        // TODO(API): Integrate with the available slots endpoint.
        // GET /api/appointments/available-slots/
        // Params: { service_ids: selectedIds, date }

        const data = await Promise.resolve(mockAvailableSlots);

        if (!ignore) {
          setResult({
            requestKey,
            slots: data,
            error: null,
          });
        }
      } catch (err) {
        if (!ignore) {
          setResult({
            requestKey,
            slots: [],
            error: err,
          });
        }
      }
    }

    loadSlots();

    return () => {
      ignore = true;
    };
  }, [requestKey]);

  const isCurrentResult = result.requestKey === requestKey;

  return {
    slots: requestKey && isCurrentResult ? result.slots : [],

    isLoading: Boolean(requestKey) && !isCurrentResult,

    error: requestKey && isCurrentResult ? result.error : null,
  };
}
