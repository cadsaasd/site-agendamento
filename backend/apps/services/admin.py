from django.contrib import admin
from .models import Service, Category

# Register your models here.


class ServiceAdmin(admin.ModelAdmin):
    ...


class CategoryAdmin(admin.ModelAdmin):
    ...


admin.site.register(Category, CategoryAdmin)
admin.site.register(Service, ServiceAdmin)
