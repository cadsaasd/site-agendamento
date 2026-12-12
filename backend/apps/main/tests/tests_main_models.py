import pytest

from django.core.exceptions import ValidationError
from django.db.models.deletion import ProtectedError

from apps.main.tests.factories import (
    build_landing_image,
    create_landing_image,
    create_test_image,
)
from .factories import create_category


@pytest.mark.django_db
def test_landing_image_default_values():
    image = create_landing_image()

    assert image.order == 0
    assert image.is_active is False
    assert image.title == ""


@pytest.mark.django_db
def test_landing_image_accepts_blank_title():
    image = build_landing_image(
        image=create_test_image(),
        title="",
    )

    image.full_clean()

    assert image.title == ""


@pytest.mark.django_db
def test_landing_image_rejects_invalid_section():
    image = build_landing_image(
        image=create_test_image(),
        section="invalid",
    )

    with pytest.raises(ValidationError) as error:
        image.full_clean()

    assert "section" in error.value.message_dict


@pytest.mark.django_db
def test_category_cannot_be_deleted_while_it_has_landing_images():
    category = create_category()

    create_landing_image(category=category)

    with pytest.raises(ProtectedError):
        category.delete()
