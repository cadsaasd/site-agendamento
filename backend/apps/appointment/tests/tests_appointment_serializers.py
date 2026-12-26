
import pytest

from apps.appointment.serializers import AppointmentQuerySerializer


def test_serializer_converts_service_id_to_integer():
    serializer = AppointmentQuerySerializer(
        data={"service_id": "12"}
    )

    assert serializer.is_valid()
    assert serializer.validated_data["service_id"] == 12


def test_serializer_defaults_additional_service_ids_to_empty_list():
    serializer = AppointmentQuerySerializer(
        data={"service_id": "12"}
    )

    assert serializer.is_valid()
    assert serializer.validated_data["additional_service_ids"] == []


def test_serializer_converts_additional_service_ids_to_integers():
    serializer = AppointmentQuerySerializer(
        data={
            "service_id": "12",
            "additional_service_ids": ["4", "7"],
        }
    )

    assert serializer.is_valid()
    assert serializer.validated_data["additional_service_ids"] == [4, 7]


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
def test_serializer_rejects_invalid_service_id(data, expected_error):
    serializer = AppointmentQuerySerializer(data=data)

    assert not serializer.is_valid()
    assert str(serializer.errors["service_id"][0]) == expected_error


@pytest.mark.parametrize(
    "additional_service_ids",
    [
        ["abc"],
        ["0"],
        ["-1"],
        "4",
        [str(2**63)],
    ],
)
def test_serializer_rejects_invalid_additional_service_ids(
    additional_service_ids,
):
    serializer = AppointmentQuerySerializer(
        data={
            "service_id": "12",
            "additional_service_ids": additional_service_ids,
        }
    )

    assert not serializer.is_valid()
    assert "additional_service_ids" in serializer.errors
