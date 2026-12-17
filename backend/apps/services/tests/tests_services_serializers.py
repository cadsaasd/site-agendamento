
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

    assert data == {
        "id": service.id,
        "name": "Manicure",
        "description": "Cuidados com as unhas",
        "duration": 60,
        "price": "35.00",
        "category_name": "Unhas",
        "category_id": category.id,
        "additional_services": [],
    }


@pytest.mark.django_db
def test_service_serializer_returns_additional_services():
    category = create_category()

    manicure = create_service(
        category=category,
        name="Manicure",
        description="Cuidados com as unhas",
        duration=60,
        price="35.00",
    )

    pedicure = create_service(
        category=category,
        name="Pedicure",
        description="Cuidados com os pés",
        duration=45,
        price="40.00",
    )

    nail_art = create_service(
        category=category,
        name="Nail Art",
        description="Decoração de unhas",
        duration=30,
        price="20.00",
    )

    manicure.additional_services.add(pedicure, nail_art)

    data = ServiceSerializer(manicure).data

    additional_services = {
        service["id"]: service
        for service in data["additional_services"]
    }

    assert additional_services == {
        pedicure.id: {
            "id": pedicure.id,
            "name": "Pedicure",
            "description": "Cuidados com os pés",
            "duration": 45,
            "price": "40.00",
        },
        nail_art.id: {
            "id": nail_art.id,
            "name": "Nail Art",
            "description": "Decoração de unhas",
            "duration": 30,
            "price": "20.00",
        },
    }


@pytest.mark.django_db
def test_service_serializer_does_not_nest_additional_services_recursively():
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

    data = ServiceSerializer(manicure).data

    assert data["additional_services"] == [
        {
            "id": pedicure.id,
            "name": "Pedicure",
            "description": "Cuidados com as unhas",
            "duration": 60,
            "price": "35.00",
        }
    ]


def test_category_and_additional_services_are_read_only_on_create():
    serializer = ServiceSerializer(
        data={
            "name": "Manicure",
            "description": "Cuidados com as unhas",
            "duration": 60,
            "price": "35.00",
            "category_name": "Outra",
            "category_id": 999,
            "additional_services": [],
        }
    )

    assert serializer.is_valid(), serializer.errors

    assert "category_name" not in serializer.validated_data
    assert "category_id" not in serializer.validated_data
    assert "additional_services" not in serializer.validated_data


@pytest.mark.django_db
def test_category_and_additional_services_are_read_only_on_update():
    service = create_service()

    serializer = ServiceSerializer(
        service,
        data={
            "category_name": "Outra",
            "category_id": 999,
            "additional_services": [],
        },
        partial=True,
    )

    assert serializer.is_valid(), serializer.errors

    assert "category_name" not in serializer.validated_data
    assert "category_id" not in serializer.validated_data
    assert "additional_services" not in serializer.validated_data


def test_service_serializer_requires_service_fields():
    serializer = ServiceSerializer(data={})

    assert not serializer.is_valid()

    assert {
        "name",
        "description",
        "duration",
        "price",
    } <= set(serializer.errors)
