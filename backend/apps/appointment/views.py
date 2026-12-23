from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from apps.professional.models import Professional

from .services.availability.calendar_service import CalendarService
from apps.services.models import Service
from .serializers import AppointmentQuerySerializer

# Create your views here.
CALENDAR_RANGE_DAYS = 31


class AppointmentView(APIView):
    def get(self, request):
        query_serializer = AppointmentQuerySerializer(
            data=request.query_params
        )

        query_serializer.is_valid(raise_exception=True)

        service_id = query_serializer.validated_data["service_id"]

        service = Service.objects.filter(pk=service_id).first()

        if not service:
            return Response(
                {"detail": "Serviço não encontrado."},
                status=status.HTTP_404_NOT_FOUND
            )

        professional = Professional.objects.filter(
            categories__id=service.category_id,
            is_service_provider=True,
            is_active=True
        ).first()

        if not professional:
            return Response(
                {"detail": "Nenhum profissional encontrado."},
                status=status.HTTP_404_NOT_FOUND
            )

        calendar = CalendarService().generate_calendar(
            professional.id,
            CALENDAR_RANGE_DAYS
        )

        return Response(calendar)
