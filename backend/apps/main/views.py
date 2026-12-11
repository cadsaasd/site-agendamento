from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import LandingImage
from .serializers import LandingImageSerializer
from itertools import zip_longest, islice


class LandingImageListView(APIView):
    def get(self, request):
        section = self.validate_section(request)

        if section is None:
            return Response(
                {"error": "Seção inválida."},
                status=status.HTTP_400_BAD_REQUEST
            )

        images = self.get_images(section)

        if section == "carousel":
            images = self.carousel_images_list(images)

        serializer = LandingImageSerializer(images, many=True)

        return Response(serializer.data)

    def validate_section(self, request):
        section = request.query_params.get("section")

        if section in LandingImage.Section.values:
            return section

        return None

    def get_images(self, section):
        images = LandingImage.objects.select_related("category").filter(
            is_active=True,
            section=section
        ).order_by("order")

        return images

    def carousel_images_list(self, images):
        nails_images = images.filter(
            category__slug="nails"
        ).order_by("order")

        lash_brow_images = images.filter(
            category__slug="lash_brow"
        ).order_by("order")

        carousel_images = []

        for nail, lash in islice(
            zip_longest(nails_images, lash_brow_images),
            3
        ):
            if nail:
                carousel_images.append(nail)
            if lash:
                carousel_images.append(lash)

        return carousel_images
