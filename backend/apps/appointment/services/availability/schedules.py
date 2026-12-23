from apps.professional.models import ProfessionalSchedule
from datetime import datetime, timedelta


class ScheduleService:
    def get_schedules_by_weekday(self, professional_id):
        schedules = ProfessionalSchedule.objects.filter(
            professional_id=professional_id
        )

        schedules_by_weekday = {}

        for schedule in schedules:
            schedules_by_weekday[schedule.weekday] = schedule

        return schedules_by_weekday

    def generate_times(self, current_date, start_time, end_time):
        times = []

        current_time = datetime.combine(
            current_date,
            start_time
        )

        end_datetime = datetime.combine(
            current_date,
            end_time
        )

        while current_time < end_datetime:
            times.append(current_time.strftime("%H:%M"))
            current_time += timedelta(minutes=30)

        return times
