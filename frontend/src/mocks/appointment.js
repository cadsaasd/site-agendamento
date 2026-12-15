export const mockAvailableSlots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

export function getMockAvailableDates() {
  const dates = [];
  const today = new Date();

  today.setHours(12, 0, 0, 0);

  for (let i = 1; i <= 31; i++) {
    const date = new Date(today);

    date.setDate(today.getDate() + i);

    if (date.getDay() === 0) continue;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    dates.push(`${year}-${month}-${day}`);
  }

  return dates;
}
