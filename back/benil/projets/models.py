from django.db import models
from django.utils.text import slugify

class Projet(models.Model):
    STATUT_CHOICES = (
        ('developpe', 'Développé'),
        ('incube', 'Incubé'),
        ('en_cours', 'En cours'),
    )
    
    titre = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    categorie = models.CharField(max_length=100)
    statut = models.CharField(max_length=20, choices=STATUT_CHOICES)
    description = models.TextField()
    secteur = models.CharField(max_length=100)
    image = models.ImageField(upload_to='projets/', blank=True, null=True)
    url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.titre)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.titre
    
    class Meta:
        ordering = ['-created_at']