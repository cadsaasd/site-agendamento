from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Service
from .serializers import ServiceSerializer

# Create your views here.


class ServiceListView(APIView):
    def get(self, request):
        services = Service.objects.select_related("category").prefetch_related(
            "additional_services"
        )
        serializer = ServiceSerializer(services, many=True)

        return Response(serializer.data)
