from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from apps.professional.models import Professional

from .services.availability.calendar import CalendarService

# Create your views here.


class AppointmentView(APIView):
    def get(self, request):
        category_id = request.query_params.get("category_id")

        if not category_id:
            return Response(
                {"detail": "A categoria é obrigatória."},
                status=status.HTTP_400_BAD_REQUEST
            )

        professional = Professional.objects.filter(
           categories__id=category_id,
           is_service_provider=True
           ).first()

        if not professional:
            return Response(
                {"detail": "Nenhum profissional encontrado."},
                status=status.HTTP_404_NOT_FOUND
            )

        calendar = CalendarService().generate_calendar(
            professional.id,
            31
        )

        return Response(calendar)
