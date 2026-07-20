from rest_framework import generics, filters, permissions, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Programme
from .serializers import ProgrammeSerializer
from benil.permissions import IsAdminOrReadOnly


class ProgrammeListView(generics.ListCreateAPIView):
    queryset = Programme.objects.filter(is_active=True)
    serializer_class = ProgrammeSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['modalite']
    search_fields = ['titre', 'description']
    ordering_fields = ['prix', 'duree', 'created_at']
    ordering = ['-created_at']


class ProgrammeDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Programme.objects.filter(is_active=True)
    serializer_class = ProgrammeSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'
