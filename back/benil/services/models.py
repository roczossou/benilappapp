from django.db import models
from django.utils.text import slugify

class Service(models.Model):
    titre = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    description_courte = models.TextField()
    description_longue = models.TextField()
    tarif_min = models.DecimalField(max_digits=10, decimal_places=0, null=True, blank=True)
    tarif_max = models.DecimalField(max_digits=10, decimal_places=0, null=True, blank=True)
    is_active = models.BooleanField(default=True)
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.titre)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.titre
    
class Caracteristique(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name='caracteristiques')
    texte = models.CharField(max_length=200)

    
    def __str__(self):
        return self.texte

class Technologie(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name='technologies')
    nom = models.CharField(max_length=50)
    
    def __str__(self):
        return self.nom