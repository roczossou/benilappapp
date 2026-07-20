from rest_framework import generics, filters, permissions, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Formation, Inscription
from .serializers import FormationSerializer, InscriptionSerializer,AdminInscriptionSerializer
from benil.permissions import IsAdminRole


class FormationListView(generics.ListAPIView):
    """Public : lister les formations actives."""
    queryset = Formation.objects.filter(is_active=True)
    serializer_class = FormationSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['niveau', 'modalite']
    search_fields = ['titre', 'description']
    ordering_fields = ['prix', 'duree', 'created_at']
    ordering = ['-created_at']


class FormationDetailView(generics.RetrieveAPIView):
    """Public : détail d'une formation."""
    queryset = Formation.objects.filter(is_active=True)
    serializer_class = FormationSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'


class InscriptionCreateView(generics.CreateAPIView):
    """Public : s'inscrire à une formation."""
    serializer_class = InscriptionSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        formation_id = self.kwargs.get('formation_id')
        formation = Formation.objects.get(id=formation_id)

        if self.request.user.is_authenticated:
            serializer.save(formation=formation, user=self.request.user)
        else:
            serializer.save(formation=formation)


class MesInscriptionsView(generics.ListAPIView):
    """Utilisateur connecté : voir ses propres inscriptions."""
    serializer_class = InscriptionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Inscription.objects.filter(user=self.request.user)



class AdminInscriptionsView(generics.ListAPIView):
    """Utilisateur connecté : voir ses propres inscriptions."""
    serializer_class = AdminInscriptionSerializer
    permission_classes = [IsAdminRole]

    def get_queryset(self):
        return Inscription.objects.all()

