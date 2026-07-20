from rest_framework import serializers
from .models import Service, Caracteristique, Technologie

class CaracteristiqueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Caracteristique
        fields = ['id', 'texte']

class TechnologieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Technologie
        fields = ['id', 'nom']

class ServiceSerializer(serializers.ModelSerializer):
    # Utilisez ces champs pour accepter les données imbriquées en écriture
    caracteristiques = CaracteristiqueSerializer(many=True, required=False)
    technologies = TechnologieSerializer(many=True, required=False)
    
    class Meta:
        model = Service
        fields = [
            'id',
            'titre',
            'slug',
            'description_courte',
            'description_longue',
            'tarif_min',
            'tarif_max',
            'is_active',
            'caracteristiques',
            'technologies'
        ]
        read_only_fields = ['id', 'slug']  # slug est généré automatiquement
    
    
    def validate(self, data):
        """Validation personnalisée"""
        tarif_min = data.get('tarif_min')
        tarif_max = data.get('tarif_max')
        
        if tarif_min is not None and tarif_max is not None:
            if tarif_min > tarif_max:
                raise serializers.ValidationError({
                    'tarif_min': 'Le tarif minimum ne peut pas être supérieur au tarif maximum'
                })
        
        return data
    
    def create(self, validated_data):
        """Créer un service avec ses caractéristiques et technologies"""
        caracteristiques_data = validated_data.pop('caracteristiques', [])
        technologies_data = validated_data.pop('technologies', [])
        
        # Créer le service
        service = Service.objects.create(**validated_data)
        
        # Créer les caractéristiques
        for caracteristique_data in caracteristiques_data:
            Caracteristique.objects.create(service=service, **caracteristique_data)
        
        # Créer les technologies
        for technologie_data in technologies_data:
            Technologie.objects.create(service=service, **technologie_data)
        
        return service
    
    def update(self, instance, validated_data):
        """Mettre à jour un service avec ses relations"""
        caracteristiques_data = validated_data.pop('caracteristiques', None)
        technologies_data = validated_data.pop('technologies', None)
        
        # Mettre à jour les champs du service
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        # Mettre à jour les caractéristiques si fournies
        if caracteristiques_data is not None:
            instance.caracteristiques.all().delete()
            for caracteristique_data in caracteristiques_data:
                Caracteristique.objects.create(service=instance, **caracteristique_data)
        
        # Mettre à jour les technologies si fournies
        if technologies_data is not None:
            instance.technologies.all().delete()
            for technologie_data in technologies_data:
                Technologie.objects.create(service=instance, **technologie_data)
        
        return instance
    
class ServiceReadSerializer(serializers.ModelSerializer):
    """Sérializer pour l'affichage avec les relations imbriquées"""
    caracteristiques = CaracteristiqueSerializer(many=True, read_only=True)
    technologies = TechnologieSerializer(many=True, read_only=True)
    
    class Meta:
        model = Service
        fields = [
            'id',
            'titre',
            'slug',
            'description_courte',
            'description_longue',
            'tarif_min',
            'tarif_max',
            'is_active',
            'caracteristiques',
            'technologies'
        ]