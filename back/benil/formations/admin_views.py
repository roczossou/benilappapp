from rest_framework import generics, filters, permissions, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Formation, Inscription
from .serializers import FormationSerializer, FormationWriteSerializer, InscriptionSerializer, AdminInscriptionSerializer
from benil.permissions import IsAdminRole


# =============================================================================
# ADMIN FORMATIONS — CRUD complet
# =============================================================================

class FormationAdminListCreateView(generics.ListCreateAPIView):
    """Admin : lister toutes les formations et en créer."""
    queryset = Formation.objects.all()
    permission_classes = [IsAdminRole]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['niveau', 'modalite', 'is_active']
    search_fields = ['titre', 'description']
    ordering_fields = ['prix', 'duree', 'created_at']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return FormationWriteSerializer
        return FormationSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        instance = serializer.instance
        read_serializer = FormationSerializer(instance)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED)


class FormationAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, modifier, supprimer une formation."""
    queryset = Formation.objects.all()
    permission_classes = [IsAdminRole]
    lookup_field = 'pk'

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return FormationWriteSerializer
        return FormationSerializer

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        read_serializer = FormationSerializer(instance)
        return Response(read_serializer.data)


# =============================================================================
# ADMIN INSCRIPTIONS — CRUD complet
# =============================================================================

class InscriptionAdminListView(generics.ListAPIView):
    """Admin : lister toutes les inscriptions."""
    queryset = Inscription.objects.all()
    serializer_class = AdminInscriptionSerializer
    permission_classes = [IsAdminRole]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['status', 'formation']
    search_fields = ['name', 'email', 'phone']
    ordering_fields = ['registered_at']
    ordering = ['-registered_at']


class InscriptionAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, modifier, supprimer une inscription."""
    queryset = Inscription.objects.all()
    serializer_class = AdminInscriptionSerializer
    permission_classes = [IsAdminRole]
