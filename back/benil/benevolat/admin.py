from django.contrib import admin
from .models import Benevolat


@admin.register(Benevolat)
class BenevolatAdmin(admin.ModelAdmin):
    list_display = ('prenom', 'nom', 'email', 'ville', 'status', 'is_read', 'created_at')
    list_filter = ('status', 'is_read', 'a_deja_benevolee')
    search_fields = ('prenom', 'nom', 'email', 'ville')
    readonly_fields = ('created_at', 'updated_at')
    ordering = ('-created_at',)
