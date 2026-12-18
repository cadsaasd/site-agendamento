import pytest

from django.contrib.auth import get_user_model
from django.db import IntegrityError, transaction


User = get_user_model()


def test_user_uses_phone_number_as_username_field():
    assert User.USERNAME_FIELD == "phone_number"
    assert User.REQUIRED_FIELDS == ["first_name", "last_name"]


def test_user_does_not_have_username_or_email_fields():
    field_names = {
        field.name
        for field in User._meta.get_fields()
    }

    assert "username" not in field_names
    assert "email" not in field_names


def test_user_keeps_inherited_authentication_fields():
    field_names = {
        field.name
        for field in User._meta.get_fields()
    }

    expected_fields = {
        "password",
        "last_login",
        "is_active",
        "is_staff",
        "is_superuser",
        "groups",
        "user_permissions",
        "date_joined",
    }

    assert expected_fields.issubset(field_names)


def test_phone_number_field_configuration():
    phone_field = User._meta.get_field("phone_number")

    assert phone_field.max_length == 20
    assert phone_field.unique is True


@pytest.mark.django_db
def test_user_string_representation():
    user = User.objects.create_user(
        phone_number="11999999999",
        password="senha-forte",
        first_name="Maria",
        last_name="Silva",
    )

    assert str(user) == "Maria - 11999999999"


@pytest.mark.django_db
def test_user_phone_number_must_be_unique():
    User.objects.create_user(
        phone_number="11999999999",
        password="senha-forte",
    )

    with pytest.raises(IntegrityError):
        with transaction.atomic():
            User.objects.create_user(
                phone_number="11999999999",
                password="outra-senha",
            )
