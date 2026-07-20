import os
import django
from django.utils.text import slugify

# Configuration Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'votre_projet.settings')  # Remplacez par le nom de votre projet
django.setup()

from formations.models import Formation  # Remplacez par le chemin correct vers votre modèle
from django.contrib.auth import get_user_model

User = get_user_model()

def create_formations():
    # Liste des formations à importer
    formations_data = [
        {
            "titre": "Développement Web avec React.js",
            "description": "Maîtrisez React.js et l'écosystème JavaScript moderne pour créer des interfaces web dynamiques et professionnelles.",
            "duree": "4 semaines",
            "niveau": "intermediaire",
            "places": 15,
            "modalite": "presentiel",
            "prix": 75000,
            "categorie": "Développement",
            "formateur_nom": "M. Koudoufio A."
        },
        {
            #  ormatia
            "titre": "Administration Réseau Cisco CCNA",
            "description": "Configurez et administrez des réseaux professionnels avec les équipements Cisco. Préparation à la certification CCNA.",
            "duree": "3 semaines",
            "niveau": "avance",
            "places": 12,
            "modalite": "presentiel",
            "prix": 90000,
            "categorie": "Réseaux",
            "formateur_nom": "M. Agossou B."
        },
        {
            "titre": "Python pour la Data Science",
            "description": "Apprenez Python et les bibliothèques de data science pour analyser et visualiser des données réelles.",
            "duree": "3 semaines",
            "niveau": "intermediaire",
            "places": 20,
            "modalite": "hybride",
            "prix": 65000,
            "categorie": "Développement",
            "formateur_nom": "Mme. Dangnivo C."
        },
        {
            "titre": "Marketing Digital & Réseaux Sociaux",
            "description": "Gérez efficacement votre présence en ligne. Meta Ads, Google Ads, content strategy et analyse de performance.",
            "duree": "1 semaine",
            "niveau": "debutant",
            "places": 25,
            "modalite": "en_ligne",
            "prix": 40000,
            "categorie": "Marketing",
            "formateur_nom": "Mme. Hounsou F."
        },
        {
            "titre": "Cybersécurité Fondamentaux",
            "description": "Comprenez les menaces informatiques et apprenez à protéger votre système d'information.",
            "duree": "3 semaines",
            "niveau": "intermediaire",
            "places": 10,
            "modalite": "presentiel",
            "prix": 80000,
            "categorie": "Cybersécurité",
            "formateur_nom": "M. Dossou R."
        },
        {
            "titre": "Administration Linux Serveur",
            "description": "Maîtrisez l'administration de serveurs Linux pour gérer vos infrastructures de production.",
            "duree": "2 semaines",
            "niveau": "intermediaire",
            "places": 15,
            "modalite": "presentiel",
            "prix": 55000,
            "categorie": "Systèmes",
            "formateur_nom": "M. Agossou B."
        },
        {
            "titre": "DigitalStartGo",
            "description": "Initiation au digital pour entrepreneurs souhaitant lancer leur présence en ligne de zéro. Programme complet pour créer et gérer sa présence digitale.",
            "duree": "2 semaines",
            "niveau": "debutant",
            "places": 20,
            "modalite": "presentiel",
            "prix": 45000,
            "categorie": "Digital",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "Virtuose Business",
            "description": "Formation intensive aux fondamentaux du business et de la gestion d'entreprise. Comptabilité, marketing, stratégie et leadership.",
            "duree": "3 semaines",
            "niveau": "debutant",
            "places": 20,
            "modalite": "hybride",
            "prix": 60000,
            "categorie": "Business",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "StartupCrushLab",
            "description": "Laboratoire d'accélération pour startups en phase de validation et prototypage rapide. Méthodes lean startup et design thinking appliquées.",
            "duree": "4 semaines",
            "niveau": "intermediaire",
            "places": 20,
            "modalite": "presentiel",
            "prix": 80000,
            "categorie": "Startup",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "AfriLaunch",
            "description": "Programme de lancement pensé pour les entrepreneurs africains. Réseau, contexte local et accès aux marchés régionaux africains.",
            "duree": "3 semaines",
            "niveau": "intermediaire",
            "places": 20,
            "modalite": "hybride",
            "prix": 70000,
            "categorie": "Startup",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "GeekCoding4Kids",
            "description": "Initiation ludique à la programmation pour les jeunes de 8 à 16 ans. Scratch, HTML, Python par le jeu et des projets créatifs.",
            "duree": "4 semaines",
            "niveau": "debutant",
            "places": 20,
            "modalite": "presentiel",
            "prix": 30000,
            "categorie": "Coding",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "Coder's4Africa",
            "description": "Formation intensive au développement web et mobile pour la nouvelle génération africaine. React, Node.js, Flutter et déploiement cloud.",
            "duree": "6 semaines",
            "niveau": "intermediaire",
            "places": 20,
            "modalite": "presentiel",
            "prix": 90000,
            "categorie": "Tech",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "SheTech",
            "description": "Programme dédié aux femmes : coding, entrepreneuriat et leadership dans le numérique. Espace safe et bienveillant pour apprendre et créer.",
            "duree": "4 semaines",
            "niveau": "debutant",
            "places": 20,
            "modalite": "hybride",
            "prix": 50000,
            "categorie": "Inclusion",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "Level'Up",
            "description": "Upskilling pour professionnels souhaitant monter en compétences sur les outils du digital. Excel, Google Workspace, outils IA et productivité.",
            "duree": "2 semaines",
            "niveau": "intermediaire",
            "places": 20,
            "modalite": "en_ligne",
            "prix": 40000,
            "categorie": "Digital",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "Pro2Excel-AI",
            "description": "Maîtrise d'Excel augmentée par l'IA — de la base aux tableaux de bord automatisés. Formules avancées, macros VBA et assistants IA.",
            "duree": "2 semaines",
            "niveau": "intermediaire",
            "places": 20,
            "modalite": "hybride",
            "prix": 35000,
            "categorie": "Excel & IA",
            "formateur_nom": "Équipe BeniLab"
        },
        {
            "titre": "AgriBoost",
            "description": "Accélérateur digital pour agripreneurs : e-commerce agricole et accès aux marchés régionaux. Numérique au service de l'agriculture africaine.",
            "duree": "3 semaines",
            "niveau": "debutant",
            "places": 20,
            "modalite": "presentiel",
            "prix": 45000,
            "categorie": "Agritech",
            "formateur_nom": "Équipe BeniLab"
        }
    ]
    
   
    
    
    for formation_data in formations_data:
        # Récupérer ou créer le formateur (si le nom correspond à un utilisateur existant)
        # Essayer de trouver un formateur existant avec ce nom
        try:
            # Vous pouvez adapter cette partie selon comment vous stockez les formateurs
            formateur = User.objects.get(username=formation_data['formateur_nom'])
        except User.DoesNotExist:
            # Si le formateur n'existe pas, on garde le default_user
            pass
        created_count = 0
        updated_count = 0
        # Créer ou mettre à jour la formation
        formation, created = Formation.objects.update_or_create(
            titre=formation_data['titre'],
            defaults={
                'slug': slugify(formation_data['titre']),
                'description': formation_data['description'],
                'duree': formation_data['duree'],
                'niveau': formation_data['niveau'],
                'places': formation_data['places'],
                'modalite': formation_data['modalite'],
                'categorie': formation_data['categorie'],
                'prix': formation_data['prix'],          
                'formateur': User.objects.filter(is_superuser = True).first(),
                'is_active': True,
            }
        )
        
        if created:
            created_count += 1
            print(f"✓ Formation créée: {formation.titre}")
        else:
            updated_count += 1
            print(f"✓ Formation mise à jour: {formation.titre}")
    
    print(f"\n--- Résumé ---")
    print(f"Formations créées: {created_count}")
    print(f"Formations mises à jour: {updated_count}")
    print(f"Total: {created_count + updated_count} formations traitées")

if __name__ == "__main__":
        create_formations()
        
    