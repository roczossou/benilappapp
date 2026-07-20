from django.core.management.base import BaseCommand
from django.core.management import call_command
from pages.models import Page, Pole, Partner
from programmes.models import Programme
from services.models import Service, Caracteristique, Technologie

class Command(BaseCommand):
    help = 'Charge toutes les fixtures BENILAB Ecosystem (supprime les données existantes avant)'

    def handle(self, *args, **options):
        self.stdout.write(self.style.WARNING('Suppression des données existantes...'))
        
        # Supprimer dans l'ordre inverse des dépendances
        Caracteristique.objects.all().delete()
        Technologie.objects.all().delete()
        Service.objects.all().delete()
        Programme.objects.all().delete()
        Page.objects.all().delete()  # Suppression complète pour éviter conflits PK
        Pole.objects.all().delete()
        
        self.stdout.write(self.style.SUCCESS('Données supprimées.'))
        self.stdout.write(self.style.WARNING('Chargement des nouvelles fixtures...'))
        
        # Charger les fixtures
        fixtures = [
            'pages/fixtures/poles.json',
            'pages/fixtures/pages.json',
            'programmes/fixtures/programmes.json',
            'services/fixtures/services.json',
            'services/fixtures/caracteristiques.json',
            'services/fixtures/technologies.json',
        ]
        
        for fixture in fixtures:
            try:
                call_command('loaddata', fixture)
                self.stdout.write(self.style.SUCCESS(f'✓ {fixture}'))
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'✗ {fixture}: {e}'))
        
        self.stdout.write(self.style.SUCCESS('\n✅ Toutes les fixtures BENILAB Ecosystem sont chargées !'))
