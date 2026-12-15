import { useEffect, useState } from "react";

import { mockAvailableSlots } from "../../mocks/appointment";

export default function useAvailableSlots(date, serviceId) {
  const [result, setResult] = useState({
    requestKey: null,
    slots: [],
    error: null,
  });

  const requestKey = date && serviceId ? `${serviceId}:${date}` : null;

  useEffect(() => {
    if (!requestKey) return;

    let ignore = false;

    async function loadSlots() {
      try {
        // TODO(API): Integrate with the available slots endpoint.
        // GET /api/appointments/available-slots/
        // Params: { service_id: serviceId, date }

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
