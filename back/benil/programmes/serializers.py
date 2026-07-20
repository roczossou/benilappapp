from rest_framework import serializers
from .models import *

class ProgrammeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Programme
        fields = '__all__'

class ProgrammeWriteSerializer(serializers.ModelSerializer):
    """Serializer pour création/modification de programme"""
    class Meta:
        model = Programme
        fields = ['titre', 'slug', 'description', 'duree', 'modalite', 'prix',
                  'type_programme', 'public_cible', 'objectifs', 'prerequis', 
                  'categorie', 'is_active', 'image']

