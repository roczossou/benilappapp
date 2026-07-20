# import_projets_avec_images.py
import os
import django
from django.core.files import File
from django.utils.text import slugify

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'votre_projet.settings')
django.setup()

from projets.models import Projet

def import_projets_with_images():
        projets_data = [
            {
                "titre": "SchoolSMS",
                "categorie": "Edtech",
                "sous_categorie": None,
                "statut": "developpe",
                "description": "Envoi automatisé d'informations scolaires par SMS entre établissements, parents et élèves.",
                "secteur": "Éducation",
            },
            {
                "titre": "Smart Tutor",
                "categorie": "Edtech",
                "sous_categorie": None,
                "statut": "developpe",
                "description": "Mise en relation digitalisée entre parents et enseignants particuliers.",
                "secteur": "Éducation",
            },
            {
                "titre": "Excel Mastery AI",
                "categorie": "Edtech",
                "sous_categorie": "IA",
                "statut": "developpe",
                "description": "Plateforme de formation Excel assistée par intelligence artificielle.",
                "secteur": "Formation",
            },
            {
                "titre": "AfriSwift",
                "categorie": "Fintech",
                "sous_categorie": None,
                "statut": "incube",
                "description": "Transferts d'argent transfrontaliers rapides et sécurisés pour l'Afrique.",
                "secteur": "Finance",
            },
            {
                "titre": "WhatsFlow",
                "categorie": "Automation",
                "sous_categorie": None,
                "statut": "incube",
                "description": "Automatisation des flux de communication et de vente sur WhatsApp Business.",
                "secteur": "Marketing",
            },
            {
                "titre": "Glocal Manager",
                "categorie": "Marketing",
                "sous_categorie": None,
                "statut": "incube",
                "description": "Outil de gestion de la visibilité locale et globale des entreprises sur le web.",
                "secteur": "Marketing",
            },
            {
                "titre": "YT AI Command Center",
                "categorie": "Marketing",
                "sous_categorie": "IA",
                "statut": "incube",
                "description": "Plateforme IA de pilotage et d'optimisation des chaînes YouTube.",
                "secteur": "Créateurs de contenu",
            },
            {
                "titre": "RankUp-OS SEO",
                "categorie": "SEO",
                "sous_categorie": None,
                "statut": "developpe",
                "description": "Système d'exploitation SEO tout-en-un pour améliorer le référencement naturel.",
                "secteur": "SEO & Digital",
            },
        ]
        
        created_count = 0
        updated_count = 0
        
        for projet_data in projets_data:
            projet, created = Projet.objects.update_or_create(
                titre=projet_data['titre'],
                defaults={
                    'slug': slugify(projet_data['titre']),
                    'categorie': projet_data['categorie'],
                    'statut': projet_data['statut'],
                    'description': projet_data['description'],
                    'secteur': projet_data['secteur'],
                }
            )
            
            if created:
                created_count += 1
                print(f'✓ Projet créé: {projet.titre}')
            else:
                updated_count += 1
                print(f'✓ Projet mis à jour: {projet.titre}')
        
        print( f'\nTerminé! Créés: {created_count}, Mis à jour: {updated_count}')
        print(f"\n--- Résumé ---")
        print(f"Projets créés: {created_count}")
        print(f"Projets mis à jour: {updated_count}")

if __name__ == "__main__":
    import_projets_with_images()