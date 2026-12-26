from apps.professional.models import ProfessionalSchedule
from datetime import datetime, timedelta
from django.utils import timezone


class ScheduleService:
    def get_schedules_by_weekday(self, professional_id):
        schedules = ProfessionalSchedule.objects.filter(
            professional_id=professional_id
        )

        schedules_by_weekday = {}

        for schedule in schedules:
            schedules_by_weekday[schedule.weekday] = schedule

        return schedules_by_weekday

    def _has_overlap(self, start, end, occupied_times):
        return any(
            start < occupied_end and end > occupied_start
            for occupied_start, occupied_end in occupied_times
        )

    def generate_times(self,
                       current_date,
                       start_time,
                       end_time,
                       total_duration,
                       occupied_times
                       ):
        times = []

        current_time = timezone.make_aware(
            datetime.combine(current_date, start_time)
        )

        end_datetime = timezone.make_aware(
            datetime.combine(current_date, end_time)
        )

        while current_time < end_datetime:
            appointment_end = current_time + timedelta(
                minutes=total_duration
            )

            if appointment_end <= end_datetime:
                has_conflict = self._has_overlap(
                    current_time,
                    appointment_end,
                    occupied_times
                )

                if not has_conflict:
                    times.append(current_time.strftime("%H:%M"))

            current_time += timedelta(minutes=30)

        return times
