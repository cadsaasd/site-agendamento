from django.db import models

# Create your models here.


class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Service(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    duration = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=6, decimal_places=2)
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='services'
    )

    additional_services = models.ManyToManyField(
        "self",
        symmetrical=False,
        blank=True,
        related_name="available_for"
    )

    def __str__(self):
        return f'{self.name}-{self.category}-{self.id}'
