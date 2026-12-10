from rest_framework import serializers
from .models import LandingImage


class LandingImageSerializer(serializers.ModelSerializer):
    category = serializers.CharField(
        source="category.name",
        read_only=True
    )

    class Meta:
        model = LandingImage
        fields = ["id", "image", "title", "section", "category"]

    def to_representation(self, instance):
        data = super().to_representation(instance)

        if instance.section != "carousel":
            data.pop("title")

        return data
