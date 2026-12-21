from django.contrib import admin
from django.urls import URLPattern, URLResolver, path, include
from django.conf.urls.static import static
from django.conf import settings


urlpatterns: list[URLPattern | URLResolver] = [
    path('admin/', admin.site.urls),
    path("api-auth/", include("rest_framework.urls")),
    path("api/", include("apps.main.urls")),
    path("api/", include("apps.services.urls")),
    path("api/", include("apps.appointment.urls")),
]

urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT,
)

urlpatterns += static(
    settings.STATIC_URL,
    document_root=settings.STATIC_ROOT,
)
