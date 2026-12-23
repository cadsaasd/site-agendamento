
import pytest

from django.urls import reverse
from rest_framework.test import APIClient

from apps.appointment import views as appointment_views

from apps.professional.tests.factories import create_professional

from apps.services.tests.factories import (
    create_category,
    create_service,
)


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def service(db):
    category = create_category()

    return create_service(category=category)


@pytest.mark.django_db
def test_appointment_requires_service_id(api_client):
    response = api_client.get(reverse("appointment"))

    assert response.status_code == 400
    assert "service_id" in response.data


@pytest.mark.parametrize(
    "service_id",
    ["abc", "0", "-1"],
)
@pytest.mark.django_db
def test_appointment_rejects_invalid_service_id(
    api_client,
    service_id,
):
    response = api_client.get(
        reverse("appointment"),
        {"service_id": service_id},
    )

    assert response.status_code == 400
    assert "service_id" in response.data


@pytest.mark.django_db
def test_appointment_returns_404_when_service_does_not_exist(
    api_client,
):
    response = api_client.get(
        reverse("appointment"),
        {"service_id": 99999},
    )

    assert response.status_code == 404

    assert response.data == {
        "detail": "Serviço não encontrado."
    }


@pytest.mark.django_db
def test_appointment_returns_404_when_no_professional_matches_category(
    api_client,
    service,
):
    other_category = create_category(
        name="Cílios",
        slug="cilios",
    )

    create_professional(
        categories=[other_category],
        is_active=True,
        is_service_provider=True,
    )

    response = api_client.get(
        reverse("appointment"),
        {"service_id": service.id},
    )

    assert response.status_code == 404

    assert response.data == {
        "detail": "Nenhum profissional encontrado."
    }


@pytest.mark.parametrize(
    ("is_active", "is_service_provider"),
    [
        (False, True),
        (True, False),
    ],
)
@pytest.mark.django_db
def test_appointment_ignores_ineligible_professionals(
    api_client,
    service,
    is_active,
    is_service_provider,
):
    create_professional(
        categories=[service.category],
        is_active=is_active,
        is_service_provider=is_service_provider,
    )

    response = api_client.get(
        reverse("appointment"),
        {"service_id": service.id},
    )

    assert response.status_code == 404


@pytest.mark.django_db
def test_appointment_returns_calendar_for_active_professional(
    api_client,
    service,
    monkeypatch,
):
    professional = create_professional(
        categories=[service.category],
        is_active=True,
        is_service_provider=True,
    )

    expected_calendar = {
        "2026-12-22": ["09:00", "09:30"],
    }

    called = {}

    def mock_generate_calendar(
        self,
        professional_id,
        calendar_range,
    ):
        called["professional_id"] = professional_id
        called["calendar_range"] = calendar_range

        return expected_calendar

    monkeypatch.setattr(
        appointment_views.CalendarService,
        "generate_calendar",
        mock_generate_calendar,
    )

    response = api_client.get(
        reverse("appointment"),
        {"service_id": service.id},
    )

    assert response.status_code == 200
    assert response.data == expected_calendar

    assert called == {
        "professional_id": professional.id,
        "calendar_range": 31,
    }
