from django.urls import path
from .views import ProjetListView, ProjetDetailView
from .admin_views import ProjetAdminListCreateView, ProjetAdminDetailView

urlpatterns = [
    # Admin (must be before slug patterns)
    path('admin/', ProjetAdminListCreateView.as_view(), name='projet-admin-list'),
    path('admin/<int:pk>/', ProjetAdminDetailView.as_view(), name='projet-admin-detail'),

    # Public
    path('', ProjetListView.as_view(), name='projet-list'),
    path('<slug:slug>/', ProjetDetailView.as_view(), name='projet-detail'),
]