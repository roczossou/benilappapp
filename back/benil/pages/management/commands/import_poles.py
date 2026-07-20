from django.core.management.base import BaseCommand
from pages.models import Pole
from pages.fixtures import POLES_DATA

class Command(BaseCommand):
    help = 'Importe les pôles d\'expertise dans la base de données'

    def handle(self, *args, **options):
        self.stdout.write('Import des pôles...')
        
        for pole_data in POLES_DATA:
            Pole.objects.get_or_create(
                slug=pole_data['titre'].lower().replace(' ', '-').replace('.', ''),
                defaults={
                    'titre': pole_data['titre'],
                    'numero': pole_data['numero'],
                    'description': pole_data['description'],
                    'icone': pole_data['icone'],
                    'couleur': pole_data['couleur'],
                    'badge_couleur': pole_data['badge_couleur'],
                    'badge_texte': pole_data['badge_texte'],
                    'caracteristiques': pole_data['caracteristiques'],
                    'tags': pole_data['tags'],
                    'cible': pole_data['cible'],
                    'order': pole_data['order'],
                    'is_active': True
                }
            )
            self.stdout.write(f"  ✓ {pole_data['titre']}")
        
        self.stdout.write(self.style.SUCCESS('Import terminé !'))
