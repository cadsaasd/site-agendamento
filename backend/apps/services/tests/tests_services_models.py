
import pytest

from django.db import IntegrityError, transaction
from django.db.models.deletion import ProtectedError

from .factories import (
    create_category,
    create_service,
)


@pytest.mark.django_db
def test_category_string_representation():
    category = create_category()

    assert str(category) == "Unhas"


@pytest.mark.django_db
def test_category_slug_must_be_unique():
    create_category(slug="nails")

    with pytest.raises(IntegrityError):
        with transaction.atomic():
            create_category(
                name="Unhas decoradas",
                slug="nails",
            )


@pytest.mark.django_db
def test_service_string_representation():
    service = create_service()

    assert str(service) == "Manicure-Unhas"


@pytest.mark.django_db
def test_category_cannot_be_deleted_while_it_has_services():
    category = create_category()

    create_service(category=category)

    with pytest.raises(ProtectedError):
        category.delete()


@pytest.mark.django_db
def test_service_has_no_additional_services_by_default():
    service = create_service()

    assert not service.additional_services.exists()


@pytest.mark.django_db
def test_service_can_have_multiple_additional_services():
    category = create_category()

    manicure = create_service(
        category=category,
        name="Manicure",
    )

    pedicure = create_service(
        category=category,
        name="Pedicure",
    )

    nail_art = create_service(
        category=category,
        name="Nail Art",
    )

    manicure.additional_services.add(pedicure, nail_art)

    additional_services = set(manicure.additional_services.all())

    assert additional_services == {pedicure, nail_art}

    assert manicure in pedicure.available_for.all()
    assert manicure in nail_art.available_for.all()

    # The relationship is directional.
    assert not pedicure.additional_services.filter(
        pk=manicure.pk
    ).exists()


@pytest.mark.django_db
def test_services_can_have_reciprocal_additional_relationships():
    category = create_category()

    manicure = create_service(
        category=category,
        name="Manicure",
    )

    pedicure = create_service(
        category=category,
        name="Pedicure",
    )

    manicure.additional_services.add(pedicure)
    pedicure.additional_services.add(manicure)

    assert pedicure in manicure.additional_services.all()
    assert manicure in pedicure.additional_services.all()
