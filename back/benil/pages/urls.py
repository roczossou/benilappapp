from django.urls import path
from .views import *

urlpatterns = [
    path('pages/', PageListCreateView.as_view(), name='page-list'),
    path('pages/<slug:slug>/', PageDetailView.as_view(), name='page-detail'),
    path('partners/', PartnerListCreateView.as_view(), name='partner-list'),
    path('partners/<int:pk>/', PartnerDetailView.as_view(), name='partner-rud'),
    path('poles/', PoleListCreateView.as_view(), name='pole-list'),
    path('poles/<int:pk>/', PoleDetailView.as_view(), name='pole-rud'),
]