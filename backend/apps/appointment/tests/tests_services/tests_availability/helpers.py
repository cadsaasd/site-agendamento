
from datetime import datetime
from zoneinfo import ZoneInfo

from apps.appointment.services.availability import calendar_service


LOCAL_TZ = ZoneInfo("America/Sao_Paulo")


def freeze_local_date(monkeypatch, today):
    monkeypatch.setattr(
        calendar_service.timezone,
        "localdate",
        lambda: today,
    )


def local_datetime(day, hour, minute=0):
    return datetime(
        day.year,
        day.month,
        day.day,
        hour,
        minute,
        tzinfo=LOCAL_TZ,
    )
