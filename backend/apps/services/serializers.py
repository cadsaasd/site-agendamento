
from rest_framework import serializers
from .models import Service


class ServiceSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    category_id = serializers.CharField(
        source="category.id",
        read_only=True
    )

    additional_services = serializers.SerializerMethodField()

    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "description",
            "duration",
            "price",
            "category_name",
            "category_id",
            "additional_services"
        ]

    def get_additional_services(self, obj):
        return ServiceSerializer(
            obj.additional_services.all(),
            many=True,
            context=self.context
        ).data
