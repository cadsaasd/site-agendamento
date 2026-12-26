from datetime import timedelta

import pytest
from django.core.exceptions import ValidationError
from django.utils import timezone

from apps.appointment.models import Appointment
from apps.professional.tests.factories import create_professional

from .factories import create_appointment


@pytest.fixture
def existing_appointment(db):
    start = timezone.now() + timedelta(days=1)

    return create_appointment(
        create_professional(),
        start,
        start + timedelta(hours=1),
    )


def build_appointment(existing, start_offset, end_offset):
    return Appointment(
        client=existing.client,
        professional=existing.professional,
        start_datetime=existing.start_datetime + start_offset,
        end_datetime=existing.start_datetime + end_offset,
    )


@pytest.mark.parametrize(
    "end_offset",
    [timedelta(hours=2), timedelta(hours=1)],
)
def test_clean_rejects_end_not_after_start(existing_appointment, end_offset):
    appointment = build_appointment(
        existing_appointment, timedelta(hours=2), end_offset
    )

    with pytest.raises(ValidationError) as error:
        appointment.clean()

    assert "end_datetime" in error.value.message_dict


def test_clean_rejects_overlapping_appointment(existing_appointment):
    appointment = build_appointment(
        existing_appointment,
        timedelta(minutes=30),
        timedelta(minutes=90),
    )

    with pytest.raises(ValidationError):
        appointment.clean()


def test_clean_allows_adjacent_appointment(existing_appointment):
    appointment = build_appointment(
        existing_appointment, timedelta(hours=1), timedelta(hours=2)
    )

    appointment.clean()


def test_clean_ignores_cancelled_appointments(existing_appointment):
    existing_appointment.status = Appointment.Status.CANCELLED
    existing_appointment.save()

    appointment = build_appointment(
        existing_appointment, timedelta(), timedelta(hours=1)
    )

    appointment.clean()


def test_clean_does_not_conflict_with_itself(existing_appointment):
    existing_appointment.clean()
