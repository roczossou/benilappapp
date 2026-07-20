from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import Message, Devis, NewsletterSubscription
from .serializers import MessageSerializer, DevisSerializer, NewsletterSubscriptionSerializer
from benil.permissions import IsAdminRole


# --- Messages ---

class MessageCreateView(generics.CreateAPIView):
    """Endpoint public : envoyer un message de contact."""
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = [permissions.AllowAny]

class MessageListView(generics.ListAPIView):
    """Admin : lister tous les messages."""
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = [IsAdminRole]

class MessageDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, marquer lu, supprimer un message."""
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = [IsAdminRole]


# --- Devis ---

class DevisCreateView(generics.CreateAPIView):
    """Endpoint public : soumettre une demande de devis."""
    queryset = Devis.objects.all()
    serializer_class = DevisSerializer
    permission_classes = [permissions.AllowAny]

class DevisListView(generics.ListAPIView):
    """Admin : lister toutes les demandes de devis."""
    queryset = Devis.objects.all()
    serializer_class = DevisSerializer
    permission_classes = [IsAdminRole]

class DevisDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, changer le statut, supprimer un devis."""
    queryset = Devis.objects.all()
    serializer_class = DevisSerializer
    permission_classes = [IsAdminRole]


# --- Newsletter ---

class NewsletterSubscribeView(generics.CreateAPIView):
    """Endpoint public : s'inscrire à la newsletter."""
    queryset = NewsletterSubscription.objects.all()
    serializer_class = NewsletterSubscriptionSerializer
    permission_classes = [permissions.AllowAny]

class NewsletterListView(generics.ListAPIView):
    """Admin : lister les abonnés newsletter."""
    queryset = NewsletterSubscription.objects.all()
    serializer_class = NewsletterSubscriptionSerializer
    permission_classes = [IsAdminRole]

class NewsletterDetailView(generics.RetrieveDestroyAPIView):
    """Admin : voir ou supprimer un abonné."""
    queryset = NewsletterSubscription.objects.all()
    serializer_class = NewsletterSubscriptionSerializer
    permission_classes = [IsAdminRole]

