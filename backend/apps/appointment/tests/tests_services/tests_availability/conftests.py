
import pytest

from django.utils import timezone


@pytest.fixture(autouse=True)
def use_sao_paulo_timezone():
    with timezone.override("America/Sao_Paulo"):
        yield
