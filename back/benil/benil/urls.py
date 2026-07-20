from django.contrib import admin
from django.urls import path, include , re_path
from django.conf import settings
from django.conf.urls.static import static
from rest_framework import permissions
from django.views.static import serve
# schema_view = get_schema_view(
#     openapi.Info(
#         title="BENILAB SERVICES API",
#         default_version='v1',
#         description="API pour le site BENILAB SERVICES",
#         terms_of_service="https://www.google.com/policies/terms/",
#         contact=openapi.Contact(email="contact@benilab.bj"),
#         license=openapi.License(name="BSD License"),
#     ),
#     public=True,
#     permission_classes=(permissions.AllowAny,),
# )

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/blog/', include('blog.urls')),
    path('api/formations/', include('formations.urls')),
    path('api/projets/', include('projets.urls')),
    path('api/services/', include('services.urls')),
    path('api/pages/', include('pages.urls')),
    path('api/contact/', include('contact.urls')),
    path('api/programmes/', include('programmes.urls')),
    path('api/benevolat/', include('benevolat.urls')),
    re_path(r'^media/(?P<path>.*)$', serve, {'document_root': settings.MEDIA_ROOT}),
    
    # API Documentation
    # path('api/docs/', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
    # path('api/redoc/', schema_view.with_ui('redoc', cache_timeout=0), name='schema-redoc'),
]