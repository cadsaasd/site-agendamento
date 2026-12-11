from .views import ServiceListView
from django.urls import path

urlpatterns = [
    path(
        "services/",
        ServiceListView.as_view(),
        name="services",
    ),
]
