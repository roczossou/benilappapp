from django.urls import path
from .views import *
urlpatterns = [
    path('', ProgrammeListView.as_view(), name='formation-list'),
    path('<slug:slug>/', ProgrammeDetailView.as_view(), name='formation-detail'),
]