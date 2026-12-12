from unittest.mock import patch

import pytest

from apps.main.serializers import LandingImageSerializer
from apps.main.tests.factories import (
    create_landing_image,
    create_test_image,
)


@pytest.mark.django_db
def test_carousel_representation_includes_title_and_category():
    image = create_landing_image(
        section="carousel",
        title="Trabalho de unhas",
    )

    storage = image._meta.get_field("image").storage

    with patch.object(
        storage,
        "url",
        return_value="https://example.com/test.jpg",
    ):
        data = LandingImageSerializer(image).data

    assert data["title"] == "Trabalho de unhas"
    assert data["category"] == "Unhas"
    assert data["image"] == "https://example.com/test.jpg"


@pytest.mark.django_db
def test_non_carousel_representation_does_not_include_title():
    image = create_landing_image(
        section="hero",
        title="Título interno",
    )

    storage = image._meta.get_field("image").storage

    with patch.object(
        storage,
        "url",
        return_value="https://example.com/hero.jpg",
    ):
        data = LandingImageSerializer(image).data

    assert "title" not in data
    assert data["section"] == "hero"


def test_category_is_read_only_on_create():
    serializer = LandingImageSerializer(
        data={
            "image": create_test_image(),
            "section": "carousel",
            "title": "Trabalho",
            "category": "Outra categoria",
        }
    )

    assert serializer.is_valid(), serializer.errors
    assert "category" not in serializer.validated_data


@pytest.mark.django_db
def test_category_is_read_only_on_update():
    image = create_landing_image(
        section="carousel",
        title="Trabalho",
    )

    serializer = LandingImageSerializer(
        image,
        data={"category": "Outra categoria"},
        partial=True,
    )

    assert serializer.is_valid(), serializer.errors
    assert "category" not in serializer.validated_data


def test_serializer_rejects_invalid_section():
    serializer = LandingImageSerializer(
        data={
            "image": create_test_image(),
            "section": "invalid",
            "title": "Trabalho",
        }
    )

    assert not serializer.is_valid()
    assert "section" in serializer.errors
