from django.urls import path
from .views import *
from .admin_views import ServiceAdminListCreateView, ServiceAdminDetailView

urlpatterns = [
    # Admin (doit être avant les routes slug)
    path('admin/', ServiceAdminListCreateView.as_view(), name='service-admin-list'),
    path('admin/<int:pk>/', ServiceAdminDetailView.as_view(), name='service-admin-detail'),

    # Public
    path('', ServiceListCreateView.as_view(), name='service-list'),
    path('<slug:slug>/', ServiceDetailView.as_view(), name='service-detail'),
    path('caracteristiques/', CaracteristiqueListView.as_view(), name='caracteristique-list'),
    path('technologies/', TechnologieListView.as_view(), name='technologie-list'),
]