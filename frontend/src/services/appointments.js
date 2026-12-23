import api from "./api";

// Returns { "YYYY-MM-DD": ["HH:MM", ...] }. Days off come as an empty array.
async function getCalendar(serviceId) {
  const { data } = await api.get("/api/appointment/", {
    params: { service_id: serviceId },
  });
  return data;
}

// Additional services are not supported by this endpoint yet.
export async function getAvailableDates(serviceIds) {
  const calendar = await getCalendar(serviceIds[0]);
  return Object.keys(calendar);
}

export async function getAvailableSlots(date, serviceIds) {
  const calendar = await getCalendar(serviceIds[0]);
  return calendar[date] ?? [];
}

export async function createAppointment(payload) {
  // TODO(API): implement POST /api/appointments/.
  console.log("Appointment payload:", payload);
  throw new Error("createAppointment ainda não implementado");
}
