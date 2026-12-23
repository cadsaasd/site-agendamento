import useRequest from "../useRequest";
import {
  getAvailableDates,
  getAvailableSlots,
} from "../../services/appointments";

const parseIds = (ids) => ids.split(",").map(Number);

const fetchDates = (key) => getAvailableDates(parseIds(key));

const fetchSlots = (key) => {
  const [ids, date] = key.split("|");
  return getAvailableSlots(date, parseIds(ids));
};

export function useAvailableDates(serviceIds) {
  return useRequest(serviceIds.join(",") || null, fetchDates);
}

export function useAvailableSlots(date, serviceIds) {
  const ids = serviceIds.join(",");
  return useRequest(date && ids ? `${ids}|${date}` : null, fetchSlots);
}
