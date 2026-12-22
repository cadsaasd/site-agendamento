
import pytest

from apps.appointment.serializers import AppointmentQuerySerializer


def test_serializer_converts_service_id_to_integer():
    serializer = AppointmentQuerySerializer(
        data={"service_id": "12"}
    )

    assert serializer.is_valid()
    assert serializer.validated_data["service_id"] == 12


@pytest.mark.parametrize(
    ("data", "expected_error"),
    [
        ({}, "Informe o serviço."),
        (
            {"service_id": "abc"},
            "Informe um ID de serviço válido.",
        ),
        (
            {"service_id": "0"},
            "O ID do serviço deve ser maior que zero.",
        ),
        (
            {"service_id": "-1"},
            "O ID do serviço deve ser maior que zero.",
        ),
    ],
)
def test_serializer_rejects_invalid_service_id(
    data,
    expected_error,
):
    serializer = AppointmentQuerySerializer(data=data)

    assert not serializer.is_valid()

    assert str(serializer.errors["service_id"][0]) == expected_error
