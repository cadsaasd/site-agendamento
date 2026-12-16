from django.contrib import admin
from .models import Service, Category

# Register your models here.


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    filter_horizontal = ("additional_services",)

    def get_exclude(self, request, obj=None):
        exclude = list(super().get_exclude(request, obj) or [])

        if obj is None:
            exclude.append("additional_services")

        return exclude

    def formfield_for_manytomany(self, db_field, request, **kwargs):
        if db_field.name == "additional_services":
            object_id = request.resolver_match.kwargs.get("object_id")

            if object_id:
                service = Service.objects.filter(pk=object_id).first()

                if service:
                    kwargs["queryset"] = Service.objects.filter(
                        category=service.category
                    ).exclude(pk=service.pk)

        return super().formfield_for_manytomany(
            db_field, request, **kwargs
        )


class CategoryAdmin(admin.ModelAdmin):
    ...


admin.site.register(Category, CategoryAdmin)
