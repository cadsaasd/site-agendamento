from io import BytesIO

from django.core.files.uploadedfile import SimpleUploadedFile

from PIL import Image

from apps.main.models import LandingImage
from apps.services.tests.factories import create_category


def create_test_image(name="test.jpg"):
    buffer = BytesIO()

    Image.new(
        "RGB",
        (100, 100),
        color="white",
    ).save(
        buffer,
        format="JPEG",
    )

    return SimpleUploadedFile(
        name,
        buffer.getvalue(),
        content_type="image/jpeg",
    )


def build_landing_image(category=None, **overrides):
    if category is None:
        category = create_category()

    image_data = {
        "image": "landing/test.jpg",
        "section": LandingImage.Section.HERO,
        "category": category,
    }

    image_data.update(overrides)

    return LandingImage(**image_data)


def create_landing_image(category=None, **overrides):
    image = build_landing_image(
        category=category,
        **overrides,
    )

    image.save()

    return image
