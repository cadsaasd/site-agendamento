
from datetime import date, time

import pytest

from apps.appointment.services.availability import calendar_service
from apps.professional.models import ProfessionalSchedule
from apps.professional.tests.factories import (
    create_blocked_period,
    create_professional,
    create_professional_schedule,
)

from ....factories import create_appointment
from ..helpers import freeze_local_date, local_datetime


@pytest.mark.django_db
def test_calendar_excludes_appointments(monkeypatch):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()
    service_date = date(2026, 12, 22)

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.TUESDAY,
        start_time=time(9, 0),
        end_time=time(13, 0),
    )

    create_appointment(
        professional,
        start_datetime=local_datetime(service_date, 10),
        end_datetime=local_datetime(service_date, 11),
    )

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=1,
    )

    assert result == {
        "2026-12-22": [
            "09:00",
            "11:00",
            "11:30",
            "12:00",
        ],
    }


@pytest.mark.django_db
def test_calendar_excludes_blocked_periods(monkeypatch):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()
    service_date = date(2026, 12, 22)

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.TUESDAY,
        start_time=time(9, 0),
        end_time=time(13, 0),
    )

    create_blocked_period(
        professional,
        start_datetime=local_datetime(service_date, 10),
        end_datetime=local_datetime(service_date, 11),
    )

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=1,
    )

    assert result == {
        "2026-12-22": [
            "09:00",
            "11:00",
            "11:30",
            "12:00",
        ],
    }


@pytest.mark.django_db
def test_cancelled_appointment_does_not_block_a_time_slot(
    monkeypatch,
):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()
    service_date = date(2026, 12, 22)

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.TUESDAY,
        start_time=time(9, 0),
        end_time=time(11, 0),
    )

    create_appointment(
        professional,
        start_datetime=local_datetime(service_date, 9),
        end_datetime=local_datetime(service_date, 10),
        status="cancelled",
    )

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=1,
    )

    assert result == {
        "2026-12-22": [
            "09:00",
            "09:30",
            "10:00",
        ],
    }
