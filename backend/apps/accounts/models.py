from django.contrib.auth.models import AbstractUser
from django.db import models
from .managers import UserManager


class User(AbstractUser):
    username = None  # type: ignore[assignment]
    email = None  # type: ignore[assignment]

    phone_number = models.CharField(
        max_length=20,
        unique=True
    )

    objects = UserManager()  # type: ignore[assignment,misc]

    USERNAME_FIELD = "phone_number"
    REQUIRED_FIELDS = ["first_name", "last_name"]

    def __str__(self):
        return f"{self.first_name} - {self.phone_number}"
