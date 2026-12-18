
from django.db import models
from django.conf import settings
from apps.services.models import Category
from django.utils import timezone


class Professional(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )
    categories = models.ManyToManyField(
        Category,
        related_name="professionals"
    )
    is_active = models.BooleanField(default=True)
    is_service_provider = models.BooleanField(default=False)

    def __str__(self):
        categories = ", ".join(
            self.categories.values_list("name", flat=True)
        ) or "Sem categoria"

        return (f"{self.user.first_name} - "
                f"{self.user.phone_number} - "
                f"{categories}"
                )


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
        professional = self.professional.user.first_name
        weekday = self.get_weekday_display()

        if self.is_day_off:
            return f"{professional} - {weekday} - Folga"

        return (
            f"{professional} - {weekday}: "
            f"{self.start_time:%H:%M} - {self.end_time:%H:%M}"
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
        start = timezone.localtime(self.start_datetime)
        end = timezone.localtime(self.end_datetime)

        return (
            f"{self.professional.user.first_name} - "
            f"{start:%d/%m/%Y %H:%M} - "
            f"{end:%d/%m/%Y %H:%M}"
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
