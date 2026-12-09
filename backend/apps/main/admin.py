from django.contrib import admin
from .models import LandingImages
# Register your models here.


class LandingImagesAdmin(admin.ModelAdmin):
    ...


admin.site.register(LandingImages, LandingImagesAdmin)
