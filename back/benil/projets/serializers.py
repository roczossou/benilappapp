from rest_framework import serializers
from .models import *

class ProjetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Projet
        fields = '__all__'


class ProjetWriteSerializer(serializers.ModelSerializer):
    """Serializer pour création/modification de projet"""
    class Meta:
        model = Projet
        fields = ['titre', 'slug', 'description', 'categorie', 'sous_categorie', 
                  'statut', 'secteur', 'image', 'lien_demo', 'technologies']


