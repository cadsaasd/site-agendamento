
from django.db import models
from django.conf import settings
from apps.services.models import Category


class Professional(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="professionals"
    )
    is_active = models.BooleanField(default=True)
    is_service_provider = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.user.first_name} - {self.user.phone_number}"


class ProfessionalSchedule(models.Model):
    class Weekday(models.IntegerChoices):
        MONDAY = 0, "Segunda-feira"
        TUESDAY = 1, "Terça-feira"
        WEDNESDAY = 2, "Quarta-feira"
        THURSDAY = 3, "Quinta-feira"
        FRIDAY = 4, "Sexta-feira"
        SATURDAY = 5, "Sábado"
        SUNDAY = 6, "Domingo"

    professional = models.ForeignKey(
        Professional,
        on_delete=models.CASCADE,
        related_name="schedules"
    )

    weekday = models.PositiveSmallIntegerField(
        choices=Weekday.choices
    )

    is_day_off = models.BooleanField(default=False)
    start_time = models.TimeField(null=True, blank=True)
    end_time = models.TimeField(null=True, blank=True)

    def __str__(self):
        return (
            f"{self.professional.user.first_name} - "
            f"{self.get_weekday_display()}"
        )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["professional", "weekday"],
                name="unique_professional_weekday"
            ),
            models.CheckConstraint(
                condition=(
                    models.Q(
                        is_day_off=True,
                        start_time__isnull=True,
                        end_time__isnull=True
                    ) |
                    models.Q(
                        is_day_off=False,
                        start_time__isnull=False,
                        end_time__isnull=False,
                        end_time__gt=models.F("start_time")
                    )
                ),
                name="valid_professional_schedule"
            )
        ]


class ProfessionalBlockedPeriod(models.Model):
    professional = models.ForeignKey(
        Professional,
        on_delete=models.CASCADE,
        related_name="blocked_periods"
    )

    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()

    def __str__(self):
        return (
            f"{self.professional.user.first_name} - "
            f"{self.start_datetime} - {self.end_datetime}"
        )

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(
                    end_datetime__gt=models.F("start_datetime")
                ),
                name="blocked_period_end_after_start"
            )
        ]
