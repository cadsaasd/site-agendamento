from datetime import datetime, timedelta, timezone

import pytest

from django.db import IntegrityError, transaction
from django.utils import timezone as django_timezone

from apps.professional.models import ProfessionalBlockedPeriod

from ..factories import (
    create_blocked_period,
    create_professional,
)


@pytest.mark.django_db
def test_blocked_period_string_representation():
    blocked_period = create_blocked_period()

    with django_timezone.override("America/Sao_Paulo"):
        assert str(blocked_period) == (
            f"{blocked_period.professional.user.first_name} - "
            "18/12/2026 09:00 - 18/12/2026 10:00"
        )


@pytest.mark.parametrize(
    "duration",
    [
        timedelta(0),
        timedelta(hours=-1),
    ],
)
@pytest.mark.django_db
def test_blocked_period_requires_end_after_start(duration):
    professional = create_professional()

    start_datetime = datetime(
        2026, 12, 18, 12, 0,
        tzinfo=timezone.utc,
    )

    with pytest.raises(IntegrityError):
        with transaction.atomic():
            ProfessionalBlockedPeriod.objects.create(
                professional=professional,
                start_datetime=start_datetime,
                end_datetime=start_datetime + duration,
            )


@pytest.mark.django_db
def test_professional_can_have_multiple_blocked_periods():
    professional = create_professional()

    first_period = create_blocked_period(
        professional=professional,
    )

    second_period = create_blocked_period(
        professional=professional,
        start_datetime=datetime(
            2026, 12, 19, 12, 0,
            tzinfo=timezone.utc,
        ),
        end_datetime=datetime(
            2026, 12, 19, 13, 0,
            tzinfo=timezone.utc,
        ),
    )

    assert set(professional.blocked_periods.all()) == {
        first_period,
        second_period,
    }
