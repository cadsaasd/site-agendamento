
from datetime import date, time

from apps.appointment.services.availability.schedules import ScheduleService

from .helpers import local_datetime


def test_generate_times_uses_30_minute_intervals_and_service_duration():
    schedule_service = ScheduleService()

    result = schedule_service.generate_times(
        date(2026, 12, 22),
        time(9, 0),
        time(11, 0),
        total_duration=60,
        occupied_times=[],
    )

    assert result == ["09:00", "09:30", "10:00"]


def test_generate_times_excludes_slots_that_overlap_occupied_periods():
    schedule_service = ScheduleService()
    current_date = date(2026, 12, 22)

    occupied_times = [
        (
            local_datetime(current_date, 10),
            local_datetime(current_date, 11),
        ),
    ]

    result = schedule_service.generate_times(
        current_date,
        time(9, 0),
        time(13, 0),
        total_duration=60,
        occupied_times=occupied_times,
    )

    assert result == ["09:00", "11:00", "11:30", "12:00"]


def test_generate_times_requires_the_whole_service_to_fit_in_schedule():
    schedule_service = ScheduleService()

    result = schedule_service.generate_times(
        date(2026, 12, 22),
        time(9, 0),
        time(10, 0),
        total_duration=60,
        occupied_times=[],
    )

    assert result == ["09:00"]
