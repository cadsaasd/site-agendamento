import pytest

from django.db import IntegrityError, transaction

from apps.professional.models import (
    Professional,
    ProfessionalBlockedPeriod,
    ProfessionalSchedule,
)

from ..factories import (
    create_blocked_period,
    create_category,
    create_professional,
    create_professional_schedule,
)


@pytest.mark.django_db
def test_professional_default_values():
    professional = create_professional()

    assert professional.is_active is True
    assert professional.is_service_provider is False
    assert not professional.categories.exists()


@pytest.mark.django_db
def test_professional_string_representation_without_categories():
    professional = create_professional()

    assert str(professional) == (
        f"{professional.user.first_name} - "
        f"{professional.user.phone_number} - Sem categoria"
    )


@pytest.mark.django_db
def test_professional_string_representation_with_category():
    category = create_category(name="Nails")

    professional = create_professional(
        categories=[category],
    )

    assert str(professional) == (
        f"{professional.user.first_name} - "
        f"{professional.user.phone_number} - Nails"
    )


@pytest.mark.django_db
def test_professional_can_have_multiple_categories():
    nails = create_category(
        name="Nails",
        slug="nails",
    )

    lash_brow = create_category(
        name="Lash & Brow",
        slug="lash-brow",
    )

    professional = create_professional(
        categories=[nails, lash_brow],
    )

    assert set(professional.categories.all()) == {
        nails,
        lash_brow,
    }

    assert professional in nails.professionals.all()
    assert professional in lash_brow.professionals.all()


@pytest.mark.django_db
def test_professional_string_representation_with_multiple_categories():
    nails = create_category(
        name="Nails",
        slug="nails",
    )

    lash_brow = create_category(
        name="Lash & Brow",
        slug="lash-brow",
    )

    professional = create_professional(
        categories=[nails, lash_brow],
    )

    representation = str(professional)

    assert "Nails" in representation
    assert "Lash & Brow" in representation


@pytest.mark.django_db
def test_professional_user_must_be_unique():
    professional = create_professional()

    with pytest.raises(IntegrityError):
        with transaction.atomic():
            Professional.objects.create(
                user=professional.user,
            )


@pytest.mark.django_db
def test_deleting_category_removes_professional_relationship():
    category = create_category()

    professional = create_professional(
        categories=[category],
    )

    category.delete()

    assert Professional.objects.filter(
        pk=professional.pk
    ).exists()

    assert not professional.categories.exists()


@pytest.mark.django_db
def test_deleting_user_deletes_professional_and_related_records():
    professional = create_professional()

    schedule = create_professional_schedule(
        professional=professional,
    )

    blocked_period = create_blocked_period(
        professional=professional,
    )

    professional.user.delete()

    assert not Professional.objects.filter(
        pk=professional.pk
    ).exists()

    assert not ProfessionalSchedule.objects.filter(
        pk=schedule.pk
    ).exists()

    assert not ProfessionalBlockedPeriod.objects.filter(
        pk=blocked_period.pk
    ).exists()
