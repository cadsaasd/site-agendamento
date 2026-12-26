
from apps.appointment.models import Appointment
from apps.professional.tests.factories import create_user


def create_appointment(
    professional,
    start_datetime,
    end_datetime,
    status=Appointment.Status.PENDING,
    client=None,
    **overrides,
):
    if client is None:
        client = create_user()

    appointment_data = {
        "client": client,
        "professional": professional,
        "start_datetime": start_datetime,
        "end_datetime": end_datetime,
        "status": status,
    }
    appointment_data.update(overrides)

    return Appointment.objects.create(**appointment_data)
