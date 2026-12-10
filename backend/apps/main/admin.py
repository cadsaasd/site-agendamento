from django.contrib import admin
from .models import LandingImage
# Register your models here.


class LandingImageAdmin(admin.ModelAdmin):
    ...


admin.site.register(LandingImage, LandingImageAdmin)
