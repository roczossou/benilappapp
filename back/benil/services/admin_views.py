from rest_framework import generics, filters, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Service
from .serializers import ServiceSerializer, ServiceReadSerializer
from benil.permissions import IsAdminRole


class ServiceAdminListCreateView(generics.ListCreateAPIView):
    """Admin : lister tous les services et en créer."""
    queryset = Service.objects.all()
    permission_classes = [IsAdminRole]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['is_active']
    search_fields = ['titre', 'description_courte']
    ordering_fields = ['tarif_min', 'id']
    ordering = ['-id']

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return ServiceSerializer
        return ServiceReadSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        instance = serializer.instance
        read_serializer = ServiceReadSerializer(instance)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED)


class ServiceAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, modifier, supprimer un service."""
    queryset = Service.objects.all()
    permission_classes = [IsAdminRole]
    lookup_field = 'pk'

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return ServiceSerializer
        return ServiceReadSerializer

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        read_serializer = ServiceReadSerializer(instance)
        return Response(read_serializer.data)
