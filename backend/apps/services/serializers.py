from rest_framework import serializers
from .models import Service


class AdditionalServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "description",
            "duration",
            "price",
        ]


class ServiceSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name",
        read_only=True,
    )

    category_id = serializers.IntegerField(
        source="category.id",
        read_only=True,
    )

    additional_services = AdditionalServiceSerializer(
        many=True,
        read_only=True,
    )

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
            "additional_services",
        ]
