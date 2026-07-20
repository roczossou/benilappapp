from rest_framework import generics, permissions
from .models import Benevolat
from .serializers import BenevolatSerializer, BenevolatAdminSerializer
from benil.permissions import IsAdminRole


class BenevolatCreateView(generics.CreateAPIView):
    """Public : soumettre une candidature bénévole (aucune connexion requise)."""
    queryset = Benevolat.objects.all()
    serializer_class = BenevolatSerializer
    permission_classes = [permissions.AllowAny]
    # Endpoint public : on n'inspecte aucun token. Ainsi un jeton JWT périmé
    # traînant dans le navigateur ne provoque pas de 401 avant AllowAny.
    authentication_classes = []


class BenevolatListView(generics.ListAPIView):
    """Admin : lister toutes les candidatures."""
    queryset = Benevolat.objects.all()
    serializer_class = BenevolatAdminSerializer
    permission_classes = [IsAdminRole]


class BenevolatDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, modifier statut/notes, supprimer une candidature."""
    queryset = Benevolat.objects.all()
    serializer_class = BenevolatAdminSerializer
    permission_classes = [IsAdminRole]
