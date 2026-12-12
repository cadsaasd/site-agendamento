from decimal import Decimal
from itertools import count

from apps.services.models import Category, Service


_category_sequence = count(1)


def create_category(**overrides):
    sequence = next(_category_sequence)

    category_data = {
        "name": "Unhas",
        "slug": f"category-{sequence}",
    }

    category_data.update(overrides)

    return Category.objects.create(**category_data)


def create_service(category=None, **overrides):
    if category is None:
        category = create_category()

    service_data = {
        "name": "Manicure",
        "description": "Cuidados com as unhas",
        "duration": 60,
        "price": Decimal("35.00"),
        "category": category,
    }

    service_data.update(overrides)

    return Service.objects.create(**service_data)
