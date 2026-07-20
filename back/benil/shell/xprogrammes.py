# import_programmes.py
import os
import django
from django.utils.text import slugify

# Configuration Django - À MODIFIER SELON VOTRE PROJET
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'votre_projet.settings')  # Remplacez par le nom de votre projet
django.setup()

from programmes.models import Programme  # Remplacez par votre app
from django.contrib.auth import get_user_model

User = get_user_model()

def import_programmes():
    # Données des programmes
    programmes_data = [
        {
            "titre": "DigitalStartGo",
            "description": "Initiation au digital pour entrepreneurs souhaitant lancer leur présence en ligne de zéro. Réseaux sociaux, site web basique, outils digitaux essentiels.",
            "duree": "2 semaines",
            "modalite": "presentiel",
            "prix": 45000,
            "categorie": "Digital",
        },
        {
            "titre": "Virtuose Business",
            "description": "Formation intensive aux fondamentaux du business et de la gestion d'entreprise. Comptabilité, marketing, stratégie et leadership pour les entrepreneurs africains.",
            "duree": "3 semaines",
            "modalite": "hybride",
            "prix": 60000,
            "categorie": "Business",
        },
        {
            "titre": "StartupCrushLab",
            "description": "Laboratoire d'accélération pour startups en phase de validation et prototypage rapide. Méthodes lean startup, design thinking et développement de MVP.",
            "duree": "4 semaines",
            "modalite": "presentiel",
            "prix": 80000,
            "categorie": "Startup",
        },
        {
            "titre": "AfriLaunch",
            "description": "Programme de lancement pensé pour les entrepreneurs africains. Réseau local, accès aux marchés régionaux et adaptation au contexte africain.",
            "duree": "3 semaines",
            "modalite": "hybride",
            "prix": 70000,
            "categorie": "Startup",
        },
        {
            "titre": "GeekCoding4Kids",
            "description": "Initiation ludique à la programmation pour les jeunes de 8 à 16 ans. Scratch, HTML, Python par le jeu et des projets créatifs adaptés aux enfants.",
            "duree": "4 semaines",
            "modalite": "presentiel",
            "prix": 30000,
            "categorie": "Coding",
        },
        {
            "titre": "Coder's4Africa",
            "description": "Formation intensive au développement web et mobile pour la nouvelle génération africaine. React, Node.js, Flutter et déploiement cloud avec projets réels.",
            "duree": "6 semaines",
            "modalite": "presentiel",
            "prix": 90000,
            "categorie": "Tech",
        },
        {
            "titre": "SheTech",
            "description": "Programme dédié aux femmes : coding, entrepreneuriat et leadership dans le numérique. Un espace safe et bienveillant pour apprendre et créer ensemble.",
            "duree": "4 semaines",
            "modalite": "hybride",
            "prix": 50000,
            "categorie": "Inclusion",
        },
        {
            "titre": "Level'Up",
            "description": "Upskilling pour professionnels souhaitant monter en compétences sur les outils du digital. Excel, Google Workspace, outils IA et productivité avancée.",
            "duree": "2 semaines",
            "modalite": "en_ligne",
            "prix": 40000,
            "categorie": "Digital",
        },
        {
            "titre": "Pro2Excel-AI",
            "description": "Maîtrise d'Excel augmentée par l'IA — de la base aux tableaux de bord automatisés. Formules avancées, macros VBA et assistants IA intégrés.",
            "duree": "2 semaines",
            "modalite": "hybride",
            "prix": 35000,
            "categorie": "Excel & IA",
        },
        {
            "titre": "AgriBoost",
            "description": "Accélérateur digital pour agripreneurs : e-commerce agricole et accès aux marchés régionaux. Le numérique au service de l'agriculture africaine.",
            "duree": "3 semaines",
            "modalite": "presentiel",
            "prix": 45000,
            "categorie": "Agritech",
        },
    ]
    
    # Créer ou récupérer un utilisateur formateur par défaut
    default_user, created = User.objects.get_or_create(
        username='benilab_formateur',
        defaults={
            'email': 'formateur@benilab.com',
            'first_name': 'Équipe',
            'last_name': 'BeniLab',
        }
    )
    
    if created:
        default_user.set_password('formateur123')
        default_user.save()
        print(f"✓ Utilisateur formateur par défaut créé: {default_user.username}")
    
    # Compter les programmes créés/mis à jour
    created_count = 0
    updated_count = 0
    
    for programme_data in programmes_data:
        # Créer ou mettre à jour le programme
        programme, created = Programme.objects.update_or_create(
            titre=programme_data['titre'],
            defaults={
                'slug': slugify(programme_data['titre']),
                'description': programme_data['description'],
                'duree': programme_data['duree'],
                'modalite': programme_data['modalite'],
                'prix': programme_data['prix'],
                'categorie': programme_data['categorie'],
                'formateur': default_user,
                'is_active': True,
            }
        )
        
        if created:
            created_count += 1
            print(f"✓ Programme créé: {programme.titre}")
        else:
            updated_count += 1
            print(f"✓ Programme mis à jour: {programme.titre}")
    
    # Afficher le résumé
    print("\n" + "=" * 50)
    print("RÉSUMÉ DE L'IMPORTATION")
    print("=" * 50)
    print(f"Programmes créés: {created_count}")
    print(f"Programmes mis à jour: {updated_count}")
    print(f"Total programmes: {Programme.objects.count()}")
    
    # Afficher tous les programmes importés
    print("\nListe des programmes importés:")
    for programme in Programme.objects.all():
        print(f"  - {programme.titre} ({programme.categorie}) - {programme.prix} FCFA")
    
    print("=" * 50)

import_programmes()