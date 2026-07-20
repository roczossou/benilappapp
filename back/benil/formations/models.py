from django.db import models
from django.conf import settings
from django.utils.text import slugify
class Formation(models.Model):
    MODALITE_CHOICES = (
        ('presentiel', 'Présentiel'),
        ('en_ligne', 'En ligne'),
        ('hybride', 'Hybride'),
    )
    
    NIVEAU_CHOICES = (
        ('debutant', 'Débutant'),
        ('intermediaire', 'Intermédiaire'),
        ('avance', 'Avancé'),
    )
    
    titre = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    description = models.TextField()
    duree = models.CharField(max_length=100)
    niveau = models.CharField(max_length=20, choices=NIVEAU_CHOICES)
    places = models.PositiveIntegerField()
    modalite = models.CharField(max_length=20, choices=MODALITE_CHOICES)
    prix = models.IntegerField( )
    categorie = models.CharField(max_length=50 , null = True)
    formateur = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='formations')
    image = models.ImageField(upload_to='formations/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.titre)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.titre

class Inscription(models.Model):
    STATUS_CHOICES = (
        ('pending', 'En attente'),
        ('confirmed', 'Confirmée'),
        ('cancelled', 'Annulée'),
    )
    formation = models.ForeignKey(Formation, on_delete=models.CASCADE, related_name='inscriptions')
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True,blank= True, related_name='inscris')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    message = models.TextField(null=True)
    name = models.CharField(max_length=300, null=True)
    email = models.EmailField(null=True)
    phone = models.CharField(max_length=20, null=True)
    registered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.email} - {self.formation.titre}"