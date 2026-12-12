from unittest.mock import patch

import pytest

from django.urls import reverse

from rest_framework.test import APIClient

from apps.main.tests.factories import create_landing_image
from apps.services.tests.factories import create_category


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def image_storage_url():
    from apps.main.models import LandingImage

    storage = LandingImage._meta.get_field("image").storage

    with patch.object(
        storage,
        "url",
        side_effect=lambda name: f"https://example.com/{name}",
    ):
        yield


@pytest.mark.django_db
def test_landing_images_requires_valid_section(api_client):
    url = reverse("landing-images")

    missing_section = api_client.get(url)

    invalid_section = api_client.get(
        url,
        {"section": "invalid"},
    )

    assert missing_section.status_code == 400
    assert missing_section.json() == {
        "error": "Seção inválida.",
    }

    assert invalid_section.status_code == 400


@pytest.mark.django_db
def test_hero_returns_only_active_images_in_order(
    api_client,
    image_storage_url,
):
    category = create_category()

    first = create_landing_image(
        category=category,
        image="landing/first.jpg",
        section="hero",
        order=2,
        is_active=True,
        title="Título interno",
    )

    second = create_landing_image(
        category=category,
        image="landing/second.jpg",
        section="hero",
        order=1,
        is_active=True,
    )

    create_landing_image(
        category=category,
        image="landing/inactive.jpg",
        section="hero",
        order=0,
        is_active=False,
    )

    response = api_client.get(
        reverse("landing-images"),
        {"section": "hero"},
    )

    assert response.status_code == 200

    data = response.json()

    assert [item["id"] for item in data] == [
        second.id,
        first.id,
    ]

    assert all("title" not in item for item in data)


@pytest.mark.django_db
def test_carousel_interleaves_categories_and_limits_images(
    api_client,
    image_storage_url,
):
    nails = create_category(
        name="Unhas",
        slug="nails",
    )

    lash_brow = create_category(
        name="Cílios e sobrancelhas",
        slug="lash_brow",
    )

    other = create_category(
        name="Outra",
        slug="other",
    )

    nail_images = [
        create_landing_image(
            category=nails,
            image=f"landing/nail-{index}.jpg",
            section="carousel",
            order=index,
            is_active=True,
            title=f"Nail {index}",
        )
        for index in range(1, 5)
    ]

    lash_images = [
        create_landing_image(
            category=lash_brow,
            image=f"landing/lash-{index}.jpg",
            section="carousel",
            order=index,
            is_active=True,
            title=f"Lash {index}",
        )
        for index in range(1, 5)
    ]

    create_landing_image(
        category=nails,
        image="landing/inactive.jpg",
        section="carousel",
        order=0,
        is_active=False,
    )

    create_landing_image(
        category=other,
        image="landing/other.jpg",
        section="carousel",
        order=0,
        is_active=True,
        title="Outra",
    )

    response = api_client.get(
        reverse("landing-images"),
        {"section": "carousel"},
    )

    assert response.status_code == 200

    expected_ids = [
        nail_images[0].id,
        lash_images[0].id,
        nail_images[1].id,
        lash_images[1].id,
        nail_images[2].id,
        lash_images[2].id,
    ]

    data = response.json()

    assert [item["id"] for item in data] == expected_ids
    assert all("title" in item for item in data)


@pytest.mark.django_db
def test_carousel_returns_available_images_when_category_has_fewer_items(
    api_client,
    image_storage_url,
):
    nails = create_category(
        name="Unhas",
        slug="nails",
    )

    lash_brow = create_category(
        name="Cílios e sobrancelhas",
        slug="lash_brow",
    )

    nail_images = [
        create_landing_image(
            category=nails,
            image=f"landing/nail-{index}.jpg",
            section="carousel",
            order=index,
            is_active=True,
        )
        for index in range(1, 3)
    ]

    lash_image = create_landing_image(
        category=lash_brow,
        image="landing/lash.jpg",
        section="carousel",
        order=1,
        is_active=True,
    )

    response = api_client.get(
        reverse("landing-images"),
        {"section": "carousel"},
    )

    assert response.status_code == 200

    assert [item["id"] for item in response.json()] == [
        nail_images[0].id,
        lash_image.id,
        nail_images[1].id,
    ]
