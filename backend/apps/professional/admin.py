from django.contrib import admin
from .models import (Professional,
                     ProfessionalBlockedPeriod,
                     ProfessionalSchedule
                     )
# Register your models here.


class ServiceProviderAdmin(admin.ModelAdmin):
    def formfield_for_foreignkey(
        self, db_field, request, **kwargs
    ):
        if db_field.name == "professional":
            kwargs["queryset"] = Professional.objects.filter(
                is_service_provider=True
            )

        return super().formfield_for_foreignkey(
            db_field, request, **kwargs
        )


@admin.register(Professional)
class ProfessionalAdmin(admin.ModelAdmin):
    pass


@admin.register(ProfessionalSchedule)
class ProfessionalScheduleAdmin(ServiceProviderAdmin):
    pass


@admin.register(ProfessionalBlockedPeriod)
class ProfessionalBlockedPeriodAdmin(ServiceProviderAdmin):
    pass
