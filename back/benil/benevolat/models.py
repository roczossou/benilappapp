from django.db import models


class Benevolat(models.Model):
    STATUS_CHOICES = [
        ('pending', 'En attente'),
        ('en_cours', 'En cours'),
        ('accepted', 'Accepté'),
        ('rejected', 'Refusé'),
    ]

    # Informations personnelles
    prenom = models.CharField(max_length=100)
    nom = models.CharField(max_length=100)
    email = models.EmailField()
    telephone = models.CharField(max_length=20, blank=True, null=True)
    date_naissance = models.DateField(blank=True, null=True)
    ville = models.CharField(max_length=100, blank=True, null=True)
    code_postal = models.CharField(max_length=20, blank=True, null=True)
    adresse = models.TextField(blank=True, null=True)

    # Disponibilités
    jours_disponibles = models.JSONField(default=list, blank=True)
    moments_journee = models.JSONField(default=list, blank=True)
    heures_par_semaine = models.CharField(max_length=50, blank=True, null=True)

    # Domaines et compétences
    domaines_interet = models.JSONField(default=list, blank=True)
    competences = models.TextField(blank=True, null=True)
    langues = models.TextField(blank=True, null=True)

    # Expérience et motivation
    a_deja_benevolee = models.BooleanField(null=True, blank=True)
    motivation = models.TextField()
    comment_connu = models.CharField(max_length=200, blank=True, null=True)

    # Contact d'urgence
    urgence_nom = models.CharField(max_length=100, blank=True, null=True)
    urgence_telephone = models.CharField(max_length=20, blank=True, null=True)

    # Gestion
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    is_read = models.BooleanField(default=False)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.prenom} {self.nom} — {self.email}"

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Candidature bénévole'
        verbose_name_plural = 'Candidatures bénévoles'
