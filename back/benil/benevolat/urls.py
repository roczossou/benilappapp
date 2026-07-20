from django.urls import path
from .views import BenevolatCreateView, BenevolatListView, BenevolatDetailView

urlpatterns = [
    path('', BenevolatListView.as_view(), name='benevolat-list'),
    path('postuler/', BenevolatCreateView.as_view(), name='benevolat-create'),
    path('<int:pk>/', BenevolatDetailView.as_view(), name='benevolat-detail'),
]
