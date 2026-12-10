from .views import LandingImageListView
from django.urls import path

urlpatterns = [
    path(
        "landing-images/",
        LandingImageListView.as_view(),
        name="landing-images",
    ),
]
