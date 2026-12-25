
from datetime import date, datetime, timezone as dt_timezone

from apps.appointment.services.availability import calendar_service

from ..helpers import freeze_local_date


def test_generate_dates_starts_on_following_day(monkeypatch):
    freeze_local_date(
        monkeypatch,
        date(2026, 12, 31),
    )

    calendar = calendar_service.CalendarService(
        professional_id=1
    )

    result = calendar.generate_dates(2)

    assert result == [
        date(2027, 1, 1),
        date(2027, 1, 2),
    ]


def test_generate_dates_uses_local_date_instead_of_utc_date(
    monkeypatch,
):
    monkeypatch.setattr(
        calendar_service.timezone,
        "now",
        lambda: datetime(
            2026, 12, 22, 2, 0,
            tzinfo=dt_timezone.utc,
        ),
    )

    calendar = calendar_service.CalendarService(
        professional_id=1
    )

    assert calendar.today == date(2026, 12, 21)

    assert calendar.generate_dates(1) == [
        date(2026, 12, 22),
    ]
