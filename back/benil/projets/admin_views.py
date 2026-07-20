from rest_framework import generics, filters, permissions, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Projet
from .serializers import ProjetSerializer, ProjetWriteSerializer
from benil.permissions import IsAdminRole


# =============================================================================
# ADMIN PROJETS — CRUD complet
# =============================================================================

class ProjetAdminListCreateView(generics.ListCreateAPIView):
    """Admin : lister tous les projets et en créer."""
    queryset = Projet.objects.all()
    permission_classes = [IsAdminRole]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['categorie', 'statut']
    search_fields = ['titre', 'description', 'secteur']
    ordering_fields = ['created_at']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return ProjetWriteSerializer
        return ProjetSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        instance = serializer.instance
        read_serializer = ProjetSerializer(instance)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED)


class ProjetAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, modifier, supprimer un projet."""
    queryset = Projet.objects.all()
    permission_classes = [IsAdminRole]
    lookup_field = 'pk'

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return ProjetWriteSerializer
        return ProjetSerializer

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        read_serializer = ProjetSerializer(instance)
        return Response(read_serializer.data)
