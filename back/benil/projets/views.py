from rest_framework import generics, filters,permissions
from django_filters.rest_framework import DjangoFilterBackend
from .models import Projet
from .serializers import ProjetSerializer

class ProjetListView(generics.ListAPIView):
    queryset = Projet.objects.all()
    serializer_class = ProjetSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['categorie',  'statut']
    search_fields = ['titre', 'description']
    ordering_fields = ['created_at']
    ordering = ['-created_at']
    permission_classes = [permissions.AllowAny,] 

class ProjetDetailView(generics.RetrieveAPIView):
    queryset = Projet.objects.all()
    serializer_class = ProjetSerializer
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny,]