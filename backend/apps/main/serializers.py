from rest_framework import serializers
from .models import LandingImage


class LandingImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = LandingImage
        fields = ["id", "image", "title", "section"]

    def to_representation(self, instance):
        data = super().to_representation(instance)

        if instance.section != "carousel":
            data.pop("title")

        return data
