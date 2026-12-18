from datetime import time

import pytest

from django.db import IntegrityError, transaction

from apps.professional.models import ProfessionalSchedule

from ..factories import (
    create_professional,
    create_professional_schedule,
)


@pytest.mark.django_db
def test_professional_schedule_weekday_choices():
    weekdays = [
        value
        for value, label in ProfessionalSchedule.Weekday.choices
    ]

    assert weekdays == list(range(7))


@pytest.mark.django_db
def test_professional_schedule_string_representation():
    schedule = create_professional_schedule()

    assert str(schedule) == (
        f"{schedule.professional.user.first_name} - "
        "Segunda-feira: 09:00 - 18:00"
    )


@pytest.mark.django_db
def test_professional_schedule_day_off():
    schedule = create_professional_schedule(
        is_day_off=True,
    )

    assert schedule.is_day_off is True
    assert schedule.start_time is None
    assert schedule.end_time is None

    assert str(schedule) == (
        f"{schedule.professional.user.first_name} - "
        "Segunda-feira - Folga"
    )


@pytest.mark.django_db
def test_professional_schedule_must_be_unique_per_weekday():
    schedule = create_professional_schedule()

    with pytest.raises(IntegrityError):
        with transaction.atomic():
            ProfessionalSchedule.objects.create(
                professional=schedule.professional,
                weekday=schedule.weekday,
                start_time=time(10, 0),
                end_time=time(17, 0),
            )


@pytest.mark.parametrize(
    ("is_day_off", "start_time", "end_time"),
    [
        (False, None, None),
        (False, None, time(18, 0)),
        (False, time(9, 0), None),
        (False, time(18, 0), time(9, 0)),
        (False, time(9, 0), time(9, 0)),
        (True, time(9, 0), time(18, 0)),
    ],
)
@pytest.mark.django_db
def test_professional_schedule_rejects_invalid_time_configuration(
    is_day_off,
    start_time,
    end_time,
):
    professional = create_professional()

    with pytest.raises(IntegrityError):
        with transaction.atomic():
            ProfessionalSchedule.objects.create(
                professional=professional,
                weekday=ProfessionalSchedule.Weekday.MONDAY,
                is_day_off=is_day_off,
                start_time=start_time,
                end_time=end_time,
            )
