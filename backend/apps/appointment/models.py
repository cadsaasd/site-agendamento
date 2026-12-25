from django.db import models
from apps.services.models import Service
from apps.professional.models import Professional
from django.conf import settings

# Create your models here.


class Appointment(models.Model):

    class Status(models.TextChoices):
        PENDING = "pending", "Pendente"
        CONFIRMED = "confirmed", "Confirmado"
        CANCELLED = "cancelled", "Cancelado"
        COMPLETED = "completed", "Concluído"

    client = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="appointments"
    )

    professional = models.ForeignKey(
        Professional,
        on_delete=models.PROTECT,
        related_name="appointments"
    )

    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.PENDING
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["start_datetime"]

    def __str__(self):
        return f"Agendamento - {self.professional}"


class AppointmentService(models.Model):
    appointment = models.ForeignKey(
        Appointment,
        on_delete=models.CASCADE,
        related_name="appointment_services"
    )

    service = models.ForeignKey(
        Service,
        on_delete=models.PROTECT,
        related_name="appointment_services"
    )

    is_main_service = models.BooleanField(default=False)

    price = models.DecimalField(max_digits=10, decimal_places=2)

    duration = models.PositiveIntegerField()

    def __str__(self):
        return f"{self.service.name} - {self.appointment}"
