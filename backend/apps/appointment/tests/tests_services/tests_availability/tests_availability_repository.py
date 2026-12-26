
from datetime import date

import pytest

from apps.appointment.models import Appointment
from apps.appointment.services.availability.availability import (
    AvailabilityRepository
    )
from apps.professional.tests.factories import (
    create_blocked_period,
    create_professional,
)

from .helpers import local_datetime
from apps.appointment.tests.factories import create_appointment


@pytest.mark.django_db
def test_get_appointments_by_date_groups_non_cancelled_appointments():
    professional = create_professional()
    another_professional = create_professional()

    first_day = date(2026, 12, 22)
    second_day = date(2026, 12, 23)
    outside_range = date(2026, 12, 24)

    pending_start = local_datetime(first_day, 9)
    pending_end = local_datetime(first_day, 10)

    confirmed_start = local_datetime(first_day, 11)
    confirmed_end = local_datetime(first_day, 12)

    completed_start = local_datetime(second_day, 13)
    completed_end = local_datetime(second_day, 14)

    create_appointment(
        professional,
        pending_start,
        pending_end,
        status=Appointment.Status.PENDING,
    )

    create_appointment(
        professional,
        confirmed_start,
        confirmed_end,
        status=Appointment.Status.CONFIRMED,
    )

    create_appointment(
        professional,
        local_datetime(first_day, 15),
        local_datetime(first_day, 16),
        status=Appointment.Status.CANCELLED,
    )

    create_appointment(
        professional,
        completed_start,
        completed_end,
        status=Appointment.Status.COMPLETED,
    )

    create_appointment(
        another_professional,
        local_datetime(first_day, 17),
        local_datetime(first_day, 18),
    )

    create_appointment(
        professional,
        local_datetime(outside_range, 9),
        local_datetime(outside_range, 10),
    )

    logic = AvailabilityRepository(professional.id)

    result = logic.get_appointments_by_date(
        [first_day, second_day]
    )

    assert set(result) == {first_day, second_day}

    assert set(result[first_day]) == {
        (pending_start, pending_end),
        (confirmed_start, confirmed_end),
    }

    assert set(result[second_day]) == {
        (completed_start, completed_end),
    }


@pytest.mark.django_db
@pytest.mark.filterwarnings("error::RuntimeWarning")
def test_get_blocked_periods_returns_only_periods_overlapping_date_range():
    professional = create_professional()
    another_professional = create_professional()

    first_day = date(2026, 12, 22)
    last_day = date(2026, 12, 23)

    overlapping_first_day = (
        local_datetime(first_day, 10),
        local_datetime(first_day, 11),
    )

    crossing_start_boundary = (
        local_datetime(date(2026, 12, 21), 23, 30),
        local_datetime(first_day, 0, 30),
    )

    crossing_end_boundary = (
        local_datetime(last_day, 23, 30),
        local_datetime(date(2026, 12, 24), 0, 30),
    )

    create_blocked_period(
        professional,
        start_datetime=overlapping_first_day[0],
        end_datetime=overlapping_first_day[1],
    )

    create_blocked_period(
        professional,
        start_datetime=crossing_start_boundary[0],
        end_datetime=crossing_start_boundary[1],
    )

    create_blocked_period(
        professional,
        start_datetime=crossing_end_boundary[0],
        end_datetime=crossing_end_boundary[1],
    )

    create_blocked_period(
        professional,
        start_datetime=local_datetime(
            date(2026, 12, 21), 23
        ),
        end_datetime=local_datetime(
            first_day, 0
        ),
    )

    create_blocked_period(
        professional,
        start_datetime=local_datetime(
            date(2026, 12, 24), 0
        ),
        end_datetime=local_datetime(
            date(2026, 12, 24), 1
        ),
    )

    create_blocked_period(
        another_professional,
        start_datetime=local_datetime(first_day, 12),
        end_datetime=local_datetime(first_day, 13),
    )

    logic = AvailabilityRepository(professional.id)

    result = logic.get_blocked_periods(
        [first_day, last_day]
    )

    assert set(result) == {
        overlapping_first_day,
        crossing_start_boundary,
        crossing_end_boundary,
    }


@pytest.mark.django_db
def test_get_appointments_by_date_uses_local_date_for_evening_appointments():
    professional = create_professional()
    day = date(2026, 12, 22)
    start = local_datetime(day, 21)
    end = local_datetime(day, 22)

    create_appointment(professional, start, end)

    result = AvailabilityRepository(
        professional.id
    ).get_appointments_by_date([day])

    assert result == {day: [(start, end)]}
