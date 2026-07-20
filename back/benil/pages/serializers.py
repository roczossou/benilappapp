from rest_framework import serializers
from .models import Page, Partner, Pole


class PageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = '__all__'


class PartnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Partner
        fields = '__all__'


class PoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pole
        fields = '__all__'