from django.db import models
from apps.services.models import Category

# Create your models here.


class LandingImage(models.Model):
    class Section(models.TextChoices):
        HERO = "hero", "Hero"
        CAROUSEL = 'carousel', "Carrossel"

    image = models.ImageField(upload_to="landing/")
    section = models.CharField(max_length=10, choices=Section.choices)
    title = models.CharField(max_length=100, blank=True)
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='landing_images'
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=False)
