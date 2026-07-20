from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework import status
from .models import Service, Caracteristique, Technologie
from .serializers import *
from benil.permissions import IsAdminRole

class CaracteristiqueListView(generics.ListAPIView):
    queryset = Caracteristique.objects.all()
    serializer_class = CaracteristiqueSerializer

class TechnologieListView(generics.ListAPIView):
    queryset = Technologie.objects.all()
    serializer_class = TechnologieSerializer


class ServiceListCreateView(generics.ListCreateAPIView):
    queryset = Service.objects.all()

    def get_permissions(self):
        if self.request.method == 'GET':
            return [permissions.AllowAny() ,]  # Pour l'affichage
        return [IsAdminRole()]  # Pour la création
    def get_serializer_class(self):
         
        if self.request.method == 'POST':
            return ServiceSerializer  # Pour la création
        return ServiceReadSerializer  # Pour l'affichage
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        
        # Retourner les données avec les relations pour la réponse
        instance = serializer.instance
        read_serializer = ServiceReadSerializer(instance)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED, headers=headers)

class ServiceDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Service.objects.all()
    permission_classes = [IsAdminRole]
    lookup_field = 'slug'
    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return ServiceSerializer  # Pour la mise à jour
        return ServiceReadSerializer  # Pour l'affichage