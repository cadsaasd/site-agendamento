from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from apps.professional.models import Professional

from .services.availability.calendar_service import CalendarService
from apps.services.models import Service
from .serializers import AppointmentQuerySerializer

CALENDAR_RANGE_DAYS = 31


class AppointmentView(APIView):
    def get(self, request):
        data = {
            "additional_service_ids": request.query_params.getlist(
                "additional_service_ids"
            ),
        }
        if "service_id" in request.query_params:
            data["service_id"] = request.query_params["service_id"]

        query_serializer = AppointmentQuerySerializer(data=data)

        query_serializer.is_valid(raise_exception=True)

        service_id = query_serializer.validated_data["service_id"]
        additional_service_ids = query_serializer.validated_data[
            "additional_service_ids"
        ]

        service = Service.objects.filter(pk=service_id).first()

        if not service:
            return Response(
                {"detail": "Serviço não encontrado."},
                status=status.HTTP_404_NOT_FOUND
            )

        valid_additional_services = service.additional_services.filter(
            id__in=additional_service_ids
        )

        if valid_additional_services.count() != len(additional_service_ids):
            return Response(
                {"detail": "Um ou mais serviços adicionais são inválidos."},
                status=status.HTTP_400_BAD_REQUEST
            )

        service_ids = [service_id] + additional_service_ids

        services = Service.objects.filter(id__in=service_ids)

        total_duration = sum(
            selected_service.duration for selected_service in services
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

        calendar = CalendarService(professional.id).generate_calendar(
            total_duration,
            CALENDAR_RANGE_DAYS
        )

        return Response(calendar)
