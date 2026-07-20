from rest_framework import generics
from .models import Page, Partner, Pole
from .serializers import PageSerializer, PartnerSerializer, PoleSerializer
from benil.permissions import IsAdminOrReadOnly


class PageListCreateView(generics.ListCreateAPIView):
    queryset = Page.objects.filter(is_published=True)
    serializer_class = PageSerializer
    permission_classes = [IsAdminOrReadOnly]


class PageDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Page.objects.all()
    serializer_class = PageSerializer
    lookup_field = 'slug'
    permission_classes = [IsAdminOrReadOnly]


class PartnerListCreateView(generics.ListCreateAPIView):
    queryset = Partner.objects.all()
    serializer_class = PartnerSerializer
    permission_classes = [IsAdminOrReadOnly]


class PartnerDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Partner.objects.all()
    serializer_class = PartnerSerializer
    permission_classes = [IsAdminOrReadOnly]


class PoleListCreateView(generics.ListCreateAPIView):
    queryset = Pole.objects.filter(is_active=True)
    serializer_class = PoleSerializer
    permission_classes = [IsAdminOrReadOnly]


class PoleDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Pole.objects.all()
    serializer_class = PoleSerializer
    permission_classes = [IsAdminOrReadOnly]