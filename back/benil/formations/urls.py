from django.urls import path
from .views import *
from .admin_views import (
    FormationAdminListCreateView, FormationAdminDetailView,
    InscriptionAdminListView, InscriptionAdminDetailView
)

urlpatterns = [
    # Admin (must be before slug patterns)
    path('admin/', FormationAdminListCreateView.as_view(), name='formation-admin-list'),
    path('admin/<int:pk>/', FormationAdminDetailView.as_view(), name='formation-admin-detail'),
    path('inscriptions/admin/', InscriptionAdminListView.as_view(), name='inscription-admin-list'),
    path('inscriptions/admin/<int:pk>/', InscriptionAdminDetailView.as_view(), name='inscription-admin-detail'),

    # Public
    path('', FormationListView.as_view(), name='formation-list'),
    path('<slug:slug>/', FormationDetailView.as_view(), name='formation-detail'),
    path('<int:formation_id>/inscrire/', InscriptionCreateView.as_view(), name='inscription-create'),
    path('inscriptions/', MesInscriptionsView.as_view(), name='mes-inscriptions'),
]