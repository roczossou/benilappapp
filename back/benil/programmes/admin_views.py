from rest_framework import generics, filters, permissions, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Programme
from .serializers import ProgrammeSerializer, ProgrammeWriteSerializer
from benil.permissions import IsAdminRole


# =============================================================================
# ADMIN PROGRAMMES — CRUD complet
# =============================================================================

class ProgrammeAdminListCreateView(generics.ListCreateAPIView):
    """Admin : lister tous les programmes et en créer."""
    queryset = Programme.objects.all()
    permission_classes = [IsAdminRole]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['modalite', 'type_programme', 'is_active']
    search_fields = ['titre', 'description', 'public_cible']
    ordering_fields = ['prix', 'duree', 'created_at']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return ProgrammeWriteSerializer
        return ProgrammeSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        instance = serializer.instance
        read_serializer = ProgrammeSerializer(instance)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED)


class ProgrammeAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, modifier, supprimer un programme."""
    queryset = Programme.objects.all()
    permission_classes = [IsAdminRole]
    lookup_field = 'pk'

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return ProgrammeWriteSerializer
        return ProgrammeSerializer

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        read_serializer = ProgrammeSerializer(instance)
        return Response(read_serializer.data)
