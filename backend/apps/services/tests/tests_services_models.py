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
