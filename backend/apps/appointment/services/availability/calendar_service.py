from datetime import datetime, timedelta
from django.utils import timezone
from .schedules import ScheduleService
from .availability import AvailabilityRepository


class CalendarService:
    def __init__(self, professional_id):
        self.today = timezone.localdate()
        self.professional_id = professional_id
        self.schedules_manager = ScheduleService()
        self.availability_repository = AvailabilityRepository(professional_id)

    def generate_dates(self, calendar_range):

        dates = []

        for day in range(1, calendar_range + 1):
            current_date = self.today + timedelta(days=day)
            dates.append(current_date)

        return dates

    def _get_occupied_times(
        self,
        current_date,
        daily_schedule,
        appointments_by_date,
        blocked_periods
    ):
        occupied_times = list(
            appointments_by_date.get(current_date, [])
        )

        work_start = timezone.make_aware(
            datetime.combine(current_date, daily_schedule.start_time)
        )

        work_end = timezone.make_aware(
            datetime.combine(current_date, daily_schedule.end_time)
        )

        occupied_times.extend(
            (
                max(start, work_start),
                min(end, work_end)
            )
            for start, end in blocked_periods
            if start < work_end and end > work_start
        )

        return occupied_times

    def generate_calendar(self, total_duration, calendar_range):
        dates = self.generate_dates(calendar_range)

        weekly_schedules = self.schedules_manager.get_schedules_by_weekday(
            self.professional_id
        )

        appointments_by_date = (
            self.availability_repository.get_appointments_by_date(dates)
        )

        blocked_periods = self.availability_repository.get_blocked_periods(
            dates
        )

        calendar = {}

        for current_date in dates:
            daily_schedule = weekly_schedules.get(current_date.weekday())

            if not daily_schedule or daily_schedule.is_day_off:
                calendar[current_date.isoformat()] = []
                continue

            occupied_times = self._get_occupied_times(
                current_date,
                daily_schedule,
                appointments_by_date,
                blocked_periods
            )

            times = self.schedules_manager.generate_times(
                current_date,
                daily_schedule.start_time,
                daily_schedule.end_time,
                total_duration,
                occupied_times
            )

            calendar[current_date.isoformat()] = times

        return calendar
