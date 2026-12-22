
from datetime import (
    date,
    datetime,
    time,
    timezone as dt_timezone,
)

import pytest

from django.utils import timezone as django_timezone

from apps.appointment.services.availability import calendar as calendar_module
from apps.appointment.services.availability.schedules import ScheduleService

from apps.professional.models import ProfessionalSchedule

from apps.professional.tests.factories import (
    create_professional,
    create_professional_schedule,
)


def freeze_local_date(monkeypatch, today):
    monkeypatch.setattr(
        calendar_module.timezone,
        "localdate",
        lambda: today,
    )


def test_generate_times_uses_30_minute_intervals():
    schedule_service = ScheduleService()

    result = schedule_service.generate_times(
        date(2026, 12, 22),
        time(9, 0),
        time(11, 0),
    )

    assert result == [
        "09:00",
        "09:30",
        "10:00",
        "10:30",
    ]


def test_generate_dates_starts_on_following_day(monkeypatch):
    freeze_local_date(
        monkeypatch,
        date(2026, 12, 31),
    )

    calendar = calendar_module.CalendarService()

    result = calendar.generate_dates(2)

    assert result == [
        date(2027, 1, 1),
        date(2027, 1, 2),
    ]


def test_generate_dates_uses_local_date_instead_of_utc_date(
    monkeypatch,
):
    with django_timezone.override("America/Sao_Paulo"):
        monkeypatch.setattr(
            calendar_module.timezone,
            "now",
            lambda: datetime(
                2026, 12, 22, 2, 0,
                tzinfo=dt_timezone.utc,
            ),
        )

        calendar = calendar_module.CalendarService()

        result = calendar.generate_dates(1)

    assert result == [
        date(2026, 12, 22),
    ]


@pytest.mark.django_db
def test_calendar_returns_empty_list_when_professional_has_no_schedule(
    monkeypatch,
):
    freeze_local_date(
        monkeypatch,
        date(2026, 12, 21),
    )

    professional = create_professional()

    calendar = calendar_module.CalendarService()

    result = calendar.generate_calendar(
        professional.id,
        1,
    )

    assert result == {
        "2026-12-22": [],
    }


@pytest.mark.django_db
def test_calendar_returns_empty_list_for_day_off(monkeypatch):
    freeze_local_date(
        monkeypatch,
        date(2026, 12, 21),
    )

    professional = create_professional()

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.TUESDAY,
        is_day_off=True,
    )

    calendar = calendar_module.CalendarService()

    result = calendar.generate_calendar(
        professional.id,
        1,
    )

    assert result == {
        "2026-12-22": [],
    }


@pytest.mark.django_db
def test_calendar_ignores_schedule_from_different_weekday(
    monkeypatch,
):
    freeze_local_date(
        monkeypatch,
        date(2026, 12, 21),
    )

    professional = create_professional()

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.MONDAY,
    )

    calendar = calendar_module.CalendarService()

    result = calendar.generate_calendar(
        professional.id,
        1,
    )

    assert result["2026-12-22"] == []


@pytest.mark.django_db
def test_calendar_does_not_use_another_professionals_schedule(
    monkeypatch,
):
    freeze_local_date(
        monkeypatch,
        date(2026, 12, 21),
    )

    professional = create_professional()
    another_professional = create_professional()

    create_professional_schedule(
        professional=another_professional,
        weekday=ProfessionalSchedule.Weekday.TUESDAY,
    )

    calendar = calendar_module.CalendarService()

    result = calendar.generate_calendar(
        professional.id,
        1,
    )

    assert result["2026-12-22"] == []


@pytest.mark.django_db
def test_calendar_includes_sunday_when_professional_has_schedule(
    monkeypatch,
):
    freeze_local_date(
        monkeypatch,
        date(2026, 12, 21),
    )

    professional = create_professional()

    create_professional_schedule(
        professional=professional,
        weekday=ProfessionalSchedule.Weekday.SUNDAY,
    )

    calendar = calendar_module.CalendarService()

    result = calendar.generate_calendar(
        professional.id,
        6,
    )

    assert result["2026-12-27"]
    assert result["2026-12-27"][0] == "09:00"
