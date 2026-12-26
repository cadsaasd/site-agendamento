
from datetime import date

import pytest

from apps.appointment.services.availability import calendar_service
from apps.professional.models import ProfessionalSchedule
from apps.professional.tests.factories import (
    create_professional,
    create_professional_schedule,
)

from ..helpers import freeze_local_date


@pytest.mark.django_db
def test_calendar_returns_empty_list_when_professional_has_no_schedule(
    monkeypatch,
):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=1,
    )

    assert result == {
        "2026-12-22": [],
    }


@pytest.mark.django_db
def test_calendar_returns_empty_list_for_day_off(monkeypatch):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.TUESDAY,
        is_day_off=True,
    )

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=1,
    )

    assert result == {
        "2026-12-22": [],
    }


@pytest.mark.django_db
def test_calendar_ignores_schedule_from_different_weekday(
    monkeypatch,
):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.MONDAY,
    )

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=1,
    )

    assert result["2026-12-22"] == []


@pytest.mark.django_db
def test_calendar_does_not_use_another_professionals_schedule(
    monkeypatch,
):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()
    another_professional = create_professional()

    create_professional_schedule(
        professional=another_professional,
        weekday=ProfessionalSchedule.Weekday.TUESDAY,
    )

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=1,
    )

    assert result["2026-12-22"] == []


@pytest.mark.django_db
def test_calendar_includes_sunday_when_professional_has_schedule(
    monkeypatch,
):
    freeze_local_date(monkeypatch, date(2026, 12, 21))

    professional = create_professional()

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.SUNDAY,
    )

    calendar = calendar_service.CalendarService(
        professional.id
    )

    result = calendar.generate_calendar(
        total_duration=60,
        calendar_range=6,
    )

    assert result["2026-12-27"]
    assert result["2026-12-27"][0] == "09:00"
