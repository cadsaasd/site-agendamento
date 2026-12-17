
import pytest

from django.urls import reverse

from rest_framework.test import APIClient

from .factories import (
    create_category,
    create_service,
)


@pytest.mark.django_db
def test_services_endpoint_returns_all_services_with_category_data():
    category = create_category(slug="nails")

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

    response = APIClient().get(reverse("services"))

    assert response.status_code == 200

    data = response.json()

    expected = {
        manicure.id: {
            "id": manicure.id,
            "name": "Manicure",
            "description": "Cuidados com as unhas",
            "duration": 60,
            "price": "35.00",
            "category_name": "Unhas",
            "category_id": category.id,
            "additional_services": [],
        },
        pedicure.id: {
            "id": pedicure.id,
            "name": "Pedicure",
            "description": "Cuidados com os pés",
            "duration": 45,
            "price": "40.00",
            "category_name": "Unhas",
            "category_id": category.id,
            "additional_services": [],
        },
    }

    assert len(data) == 2
    assert {item["id"] for item in data} == set(expected)

    for service_data in data:
        assert service_data == expected[service_data["id"]]


@pytest.mark.django_db
def test_services_endpoint_returns_empty_list_without_services():
    response = APIClient().get(reverse("services"))

    assert response.status_code == 200
    assert response.json() == []


@pytest.mark.django_db
def test_services_endpoint_returns_additional_services():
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

    manicure.additional_services.add(pedicure)

    response = APIClient().get(reverse("services"))

    assert response.status_code == 200

    data = {
        service["id"]: service
        for service in response.json()
    }

    assert data[manicure.id]["additional_services"] == [
        {
            "id": pedicure.id,
            "name": "Pedicure",
            "description": "Cuidados com os pés",
            "duration": 45,
            "price": "40.00",
        }
    ]


@pytest.mark.django_db
def test_services_endpoint_handles_reciprocal_additional_services():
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

    response = APIClient().get(reverse("services"))

    assert response.status_code == 200

    data = {
        service["id"]: service
        for service in response.json()
    }

    assert data[manicure.id]["additional_services"] == [
        {
            "id": pedicure.id,
            "name": "Pedicure",
            "description": "Cuidados com as unhas",
            "duration": 60,
            "price": "35.00",
        }
    ]

    assert data[pedicure.id]["additional_services"] == [
        {
            "id": manicure.id,
            "name": "Manicure",
            "description": "Cuidados com as unhas",
            "duration": 60,
            "price": "35.00",
        }
    ]
