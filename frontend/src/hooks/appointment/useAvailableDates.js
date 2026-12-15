import { useEffect, useState } from "react";

import { getMockAvailableDates } from "../../mocks/appointment";

export default function useAvailableDates(serviceId) {
  const [result, setResult] = useState({
    serviceId: null,
    dates: [],
    error: null,
  });

  useEffect(() => {
    if (!serviceId) return;

    let ignore = false;

    async function loadDates() {
      try {
        // TODO(API): Integrate with the available dates endpoint.
        // GET /api/appointments/available-dates/
        // Params: { service_id: serviceId }

        const data = await Promise.resolve(getMockAvailableDates());

        if (!ignore) {
          setResult({
            serviceId,
            dates: data,
            error: null,
          });
        }
      } catch (err) {
        if (!ignore) {
          setResult({
            serviceId,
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
  }, [serviceId]);

  const hasService = Boolean(serviceId);
  const isCurrentResult = result.serviceId === serviceId;

  return {
    dates: hasService && isCurrentResult ? result.dates : [],

    isLoading: hasService && !isCurrentResult,

    error: hasService && isCurrentResult ? result.error : null,
  };
}
