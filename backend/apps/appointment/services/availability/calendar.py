from datetime import timedelta
from django.utils import timezone
from .schedules import ScheduleService


class CalendarService:
    def generate_dates(self, calendar_range):
        today = timezone.localdate()
        dates = []

        for day in range(1, calendar_range + 1):
            current_date = today + timedelta(days=day)
            dates.append(current_date)

        return dates

    def generate_calendar(self, professional_id, calendar_range):
        dates = self.generate_dates(calendar_range)
        schedules_manager = ScheduleService()
        weekly_schedules = schedules_manager.get_schedules_by_weekday(
            professional_id
            )
        calendar = {}

        for current_date in dates:
            weekday = current_date.weekday()
            daily_schedule = weekly_schedules.get(weekday)

            if not daily_schedule or daily_schedule.is_day_off:
                calendar[current_date.isoformat()] = []
                continue

            times = schedules_manager.generate_times(
                daily_schedule.start_time,
                daily_schedule.end_time
            )
            calendar[current_date.isoformat()] = times

        return calendar
