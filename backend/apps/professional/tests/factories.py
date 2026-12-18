from datetime import datetime, time, timezone
from itertools import count

from apps.accounts.models import User
from apps.professional.models import (
    Professional,
    ProfessionalBlockedPeriod,
    ProfessionalSchedule,
)
from apps.services.models import Category


_user_sequence = count(1)
_category_sequence = count(1)


def create_user(**overrides):
    sequence = next(_user_sequence)

    user_data = {
        "phone_number": f"1199999{sequence:04d}",
        "first_name": "Maria",
        "last_name": "Silva",
        "password": "senha-forte",
    }

    user_data.update(overrides)

    password = user_data.pop("password")

    return User.objects.create_user(
        password=password,
        **user_data,
    )


def create_category(**overrides):
    sequence = next(_category_sequence)

    category_data = {
        "name": "Unhas",
        "slug": f"category-{sequence}",
    }

    category_data.update(overrides)

    return Category.objects.create(**category_data)


def create_professional(
    user=None,
    categories=None,
    **overrides,
):
    if user is None:
        user = create_user()

    professional_data = {
        "is_active": True,
        "is_service_provider": False,
    }

    professional_data.update(overrides)

    professional = Professional.objects.create(
        user=user,
        **professional_data,
    )

    if categories is not None:
        professional.categories.add(*categories)

    return professional


def create_professional_schedule(
    professional=None,
    **overrides,
):
    if professional is None:
        professional = create_professional()

    is_day_off = overrides.get("is_day_off", False)

    schedule_data = {
        "weekday": ProfessionalSchedule.Weekday.MONDAY,
        "is_day_off": is_day_off,
        "start_time": None if is_day_off else time(9, 0),
        "end_time": None if is_day_off else time(18, 0),
    }

    schedule_data.update(overrides)

    return ProfessionalSchedule.objects.create(
        professional=professional,
        **schedule_data,
    )


def create_blocked_period(
    professional=None,
    **overrides,
):
    if professional is None:
        professional = create_professional()

    blocked_period_data = {
        "start_datetime": datetime(
            2026, 12, 18, 12, 0,
            tzinfo=timezone.utc,
        ),
        "end_datetime": datetime(
            2026, 12, 18, 13, 0,
            tzinfo=timezone.utc,
        ),
    }

    blocked_period_data.update(overrides)

    return ProfessionalBlockedPeriod.objects.create(
        professional=professional,
        **blocked_period_data,
    )
