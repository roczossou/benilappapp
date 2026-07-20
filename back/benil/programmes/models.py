from django.db import models
from django.conf import settings
from django.utils.text import slugify

class Programme(models.Model):
    """Programmes d'accompagnement et d'incubation (différent des formations techniques)"""

    MODALITE_CHOICES = (
        ('presentiel', 'Présentiel'),
        ('en_ligne', 'En ligne'),
        ('hybride', 'Hybride'),
    )

    TYPE_CHOICES = (
        ('incubation', 'Incubation'),
        ('acceleration', 'Accélération'),
        ('accompagnement', 'Accompagnement'),
        ('certification', 'Certification'),
    )

    titre = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    description = models.TextField()
    duree = models.CharField(max_length=100)
    modalite = models.CharField(max_length=20, choices=MODALITE_CHOICES)
    prix = models.IntegerField()
    type_programme = models.CharField(max_length=20, choices=TYPE_CHOICES, default='accompagnement')
    public_cible = models.CharField(max_length=200, help_text="Ex: entrepreneurs, startups, PME..." ,null=True)
    objectifs = models.TextField(help_text="Objectifs du programme" , null = True)
    prerequis = models.TextField(blank=True, null=True, help_text="Prérequis éventuels")
    categorie = models.CharField(max_length=50, null=True)
    formateur = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='programmes')
    image = models.ImageField(upload_to='programmes/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.titre)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.titre} ({self.get_type_programme_display()})"
