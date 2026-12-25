from collections import defaultdict
from apps.appointment.models import Appointment
from apps.professional.models import ProfessionalBlockedPeriod
from datetime import timedelta


class AvailabilityRepository:
    def __init__(self, professional_id):
        self.professional_id = professional_id

    def get_appointments_by_date(self, dates):
        appointments = Appointment.objects.filter(
            professional_id=self.professional_id,
            start_datetime__date__in=dates
        ).exclude(
            status=Appointment.Status.CANCELLED
        ).values_list(
            "start_datetime",
            "end_datetime"
        )

        appointments_by_date = defaultdict(list)

        for start, end in appointments:
            appointments_by_date[start.date()].append((start, end))

        return dict(appointments_by_date)

    def get_blocked_periods(self, dates):
        return ProfessionalBlockedPeriod.objects.filter(
            professional_id=self.professional_id,
            start_datetime__lt=dates[-1] + timedelta(days=1),
            end_datetime__gt=dates[0]
        ).values_list("start_datetime", "end_datetime")
