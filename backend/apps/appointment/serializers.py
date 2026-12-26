from rest_framework import serializers


class AppointmentQuerySerializer(serializers.Serializer):
    service_id = serializers.IntegerField(
        min_value=1,
        error_messages={
            "required": "Informe o serviço.",
            "invalid": "Informe um ID de serviço válido.",
            "min_value": "O ID do serviço deve ser maior que zero.",
        },
    )

    additional_service_ids = serializers.ListField(
        child=serializers.IntegerField(min_value=1, max_value=2**63 - 1),
        required=False,
        default=list
    )
