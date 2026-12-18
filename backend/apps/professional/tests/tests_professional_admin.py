import pytest

from django.contrib import admin
from django.test import RequestFactory

from apps.professional.admin import (
    ProfessionalBlockedPeriodAdmin,
    ProfessionalScheduleAdmin,
)

from apps.professional.models import (
    ProfessionalBlockedPeriod,
    ProfessionalSchedule,
)

from .factories import create_professional


@pytest.mark.parametrize(
    ("admin_class", "model"),
    [
        (
            ProfessionalScheduleAdmin,
            ProfessionalSchedule,
        ),
        (
            ProfessionalBlockedPeriodAdmin,
            ProfessionalBlockedPeriod,
        ),
    ],
)
@pytest.mark.django_db
def test_admin_displays_only_service_providers(
    admin_class,
    model,
):
    provider = create_professional(
        is_service_provider=True,
    )

    secretary = create_professional(
        is_service_provider=False,
    )

    model_admin = admin_class(model, admin.site)

    request = RequestFactory().get("/admin/")

    field = model_admin.formfield_for_foreignkey(
        model._meta.get_field("professional"),
        request,
    )

    available_professionals = set(
        field.queryset.values_list("pk", flat=True)
    )

    assert available_professionals == {provider.pk}
    assert secretary.pk not in available_professionals
