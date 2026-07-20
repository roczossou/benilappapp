from django.db import models
from django.utils.text import slugify

class Page(models.Model):
    titre = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    contenu = models.TextField()
    meta_description = models.TextField(blank=True)
    is_published = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.titre)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.titre

class Partner(models.Model):
    name = models.CharField(max_length=100)
    logo = models.ImageField(upload_to='partners/', blank=True, null=True)
    url = models.URLField(blank=True, null=True)
    color = models.CharField(max_length=50)
    text_color = models.CharField(max_length=50)
    bg_color = models.CharField(max_length=50)
    border_color = models.CharField(max_length=50)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return self.name

class Pole(models.Model):
    titre = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    numero = models.CharField(max_length=5)
    description = models.TextField()
    icone = models.CharField(max_length=50)
    couleur = models.CharField(max_length=50)
    badge_couleur = models.CharField(max_length=100)
    badge_texte = models.CharField(max_length=100)
    caracteristiques = models.JSONField(default=list)
    tags = models.JSONField(default=list)
    cible = models.CharField(max_length=200)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.titre)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.titre

    class Meta:
        ordering = ['order']