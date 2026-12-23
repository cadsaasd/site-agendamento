from .views import AppointmentView
from django.urls import path

urlpatterns = [
    path(
        "appointment/",
        AppointmentView.as_view(),
        name="appointment",
    ),
]
