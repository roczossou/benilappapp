from rest_framework import serializers
from .models import Benevolat


class BenevolatSerializer(serializers.ModelSerializer):
    class Meta:
        model = Benevolat
        fields = '__all__'
        read_only_fields = ('status', 'is_read', 'notes', 'created_at', 'updated_at')


class BenevolatAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Benevolat
        fields = '__all__'
