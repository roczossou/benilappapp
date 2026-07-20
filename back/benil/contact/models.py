from django.db import models

class Message(models.Model):
    SUJET_CHOICES = (
        ('devis', 'Demande de devis'),
        ('info', 'Information service'),
        ('formation', 'Formation'),
        ('partenariat', 'Partenariat'),
        ('autre', 'Autre'),
    )
    
    nom = models.CharField(max_length=100)
    email = models.EmailField()
    telephone = models.CharField(max_length=20, blank=True, null=True)
    sujet = models.CharField(max_length=20, choices=SUJET_CHOICES)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Message de {self.nom} - {self.created_at}"
    
    class Meta:
        ordering = ['-created_at']

class Devis(models.Model):
    BUDGET_CHOICES = (
        ('lt100k', 'Moins de 100k FCFA'),
        ('100k_500k', '100k – 500k FCFA'),
        ('500k_2m', '500k – 2M FCFA'),
        ('gt2m', 'Plus de 2M FCFA'),
        ('flexible', 'À définir'),
    )
    
    DELAI_CHOICES = (
        ('urgent', 'Urgent (< 2 semaines)'),
        ('court', 'Court terme (1 mois)'),
        ('moyen', 'Moyen terme (3 mois)'),
        ('long', 'Long terme (6 mois+)'),
        ('flexible', 'Flexible'),
    )
    
    STATUS_CHOICES = (
        ('pending', 'En attente'),
        ('processing', 'En traitement'),
        ('sent', 'Envoyé'),
        ('accepted', 'Accepté'),
        ('rejected', 'Refusé'),
    )
    
    nom = models.CharField(max_length=100)
    email = models.EmailField()
    telephone = models.CharField(max_length=20, blank=True, null=True)
    entreprise = models.CharField(max_length=200, blank=True, null=True)
    service = models.CharField(max_length=100, blank=True, null=True)
    description = models.TextField()
    budget = models.CharField(max_length=20, choices=BUDGET_CHOICES)
    delai = models.CharField(max_length=20, choices=DELAI_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Devis de {self.nom} - {self.created_at}"
    
    class Meta:
        ordering = ['-created_at']

class NewsletterSubscription(models.Model):
    email = models.EmailField(unique=True)
    prenom = models.CharField(max_length=100, blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.email