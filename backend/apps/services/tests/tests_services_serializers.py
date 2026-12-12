import pytest

from apps.services.serializers import ServiceSerializer
from .factories import (
    create_category,
    create_service,
)


@pytest.mark.django_db
def test_service_serializer_returns_service_and_category_data():
    category = create_category(slug="nails")
    service = create_service(category=category)

    data = ServiceSerializer(service).data

    assert data["name"] == "Manicure"
    assert data["description"] == "Cuidados com as unhas"
    assert data["duration"] == 60
    assert data["price"] == "35.00"
    assert data["category_name"] == "Unhas"
    assert data["category_slug"] == "nails"


def test_category_fields_are_read_only_on_create():
    serializer = ServiceSerializer(
        data={
            "name": "Manicure",
            "description": "Cuidados com as unhas",
            "duration": 60,
            "price": "35.00",
            "category_name": "Outra",
            "category_slug": "other",
        }
    )

    assert serializer.is_valid(), serializer.errors

    assert "category_name" not in serializer.validated_data
    assert "category_slug" not in serializer.validated_data


@pytest.mark.django_db
def test_category_fields_are_read_only_on_update():
    service = create_service()

    serializer = ServiceSerializer(
        service,
        data={
            "category_name": "Outra",
            "category_slug": "other",
        },
        partial=True,
    )

    assert serializer.is_valid(), serializer.errors

    assert "category_name" not in serializer.validated_data
    assert "category_slug" not in serializer.validated_data


def test_service_serializer_requires_service_fields():
    serializer = ServiceSerializer(data={})

    assert not serializer.is_valid()

    assert {
        "name",
        "description",
        "duration",
        "price",
    } <= set(serializer.errors)
