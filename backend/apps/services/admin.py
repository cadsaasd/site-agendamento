from django.contrib import admin
from .models import Services, Category

# Register your models here.


class ServicesAdmin(admin.ModelAdmin):
    ...


class CategoryAdmin(admin.ModelAdmin):
    ...


admin.site.register(Category, CategoryAdmin)
admin.site.register(Services, ServicesAdmin)
