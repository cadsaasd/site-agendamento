import pytest

from django.contrib.auth import get_user_model


User = get_user_model()


@pytest.mark.django_db
def test_create_user():
    user = User.objects.create_user(
        phone_number="11999999999",
        password="senha-forte",
        first_name="Maria",
        last_name="Silva",
    )

    assert user.phone_number == "11999999999"
    assert user.first_name == "Maria"
    assert user.last_name == "Silva"

    assert user.password != "senha-forte"
    assert user.has_usable_password()
    assert user.check_password("senha-forte")

    assert user.is_active is True
    assert user.is_staff is False
    assert user.is_superuser is False


@pytest.mark.parametrize("phone_number", ["", None])
@pytest.mark.django_db
def test_create_user_requires_phone_number(phone_number):
    with pytest.raises(
        ValueError,
        match="O número de telefone é obrigatório."
    ):
        User.objects.create_user(
            phone_number=phone_number,
            password="senha-forte",
        )


@pytest.mark.django_db
def test_create_user_without_password():
    user = User.objects.create_user(
        phone_number="11999999999",
    )

    assert not user.has_usable_password()


@pytest.mark.django_db
def test_create_superuser():
    user = User.objects.create_superuser(
        phone_number="11999999999",
        password="senha-forte",
        first_name="Maria",
        last_name="Silva",
    )

    assert user.check_password("senha-forte")
    assert user.is_active is True
    assert user.is_staff is True
    assert user.is_superuser is True


@pytest.mark.parametrize(
    ("extra_fields", "error_message"),
    [
        (
            {"is_staff": False},
            "Superusuário precisa ter is_staff=True."
        ),
        (
            {"is_superuser": False},
            "Superusuário precisa ter is_superuser=True."
        ),
    ],
)
@pytest.mark.django_db
def test_create_superuser_validates_permissions(
    extra_fields,
    error_message,
):
    with pytest.raises(ValueError, match=error_message):
        User.objects.create_superuser(
            phone_number="11999999999",
            password="senha-forte",
            **extra_fields,
        )
