from rest_framework import serializers
from .models import *

class FormationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Formation
        fields = '__all__'

class FormationWriteSerializer(serializers.ModelSerializer):
    """Serializer pour création/modification de formation"""
    class Meta:
        model = Formation
        fields = ['titre', 'slug', 'description', 'duree', 'modalite', 'prix', 
                  'niveau', 'places', 'formateur', 'is_active', 'image', 'categorie']

class InscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Inscription
        fields =['message','name','email','phone']

class AdminInscriptionSerializer(serializers.ModelSerializer):
    formation  =serializers.CharField(source='formation.title',read_only=True)
    class Meta:
        model = Inscription
        fields = ['id', 'formation', 'user', 'name', 'email', 'phone', 'status', 'message', 'registered_at']
#  formation = models.ForeignKey(Formation, on_delete=models.CASCADE, related_name='inscriptions')
    # user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='inscriptions')
    # status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    # message = models.TextField(null=True)
    # registered_at = models.DateTimeField(auto_now_add=True)
   