from datetime import timedelta
from django.utils import timezone
from .schedules import ScheduleService


class CalendarService:
    def __init__(self):
        self.today = timezone.localdate()
        self.schedules_manager = ScheduleService()

    def generate_dates(self, calendar_range):

        dates = []

        for day in range(1, calendar_range + 1):
            current_date = self.today + timedelta(days=day)
            dates.append(current_date)

        return dates

    def generate_calendar(self, professional_id, calendar_range):
        dates = self.generate_dates(calendar_range)
        weekly_schedules = self.schedules_manager.get_schedules_by_weekday(
            professional_id
            )
        calendar = {}

        for current_date in dates:
            weekday = current_date.weekday()
            daily_schedule = weekly_schedules.get(weekday)

            if not daily_schedule or daily_schedule.is_day_off:
                calendar[current_date.isoformat()] = []
                continue

            times = self.schedules_manager.generate_times(
                current_date,
                daily_schedule.start_time,
                daily_schedule.end_time
            )
            calendar[current_date.isoformat()] = times

        return calendar
