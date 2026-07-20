# import_services_auto_slug.py
import os
import django
from django.utils.text import slugify

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'votre_projet.settings')
django.setup()

from services.models import Service, Caracteristique, Technologie

def import_services_auto_slug():
    services_data = [
        {
            "titre": "Développement Web & Mobile",
            "slug": "developpement-web-mobile",
            "description_courte": "Sites vitrine, e-commerce & applications",
            "description_longue": "Nous concevons des solutions numériques modernes et performantes — des sites vitrines professionnels aux applications mobiles multiplateformes — adaptées aux entreprises béninoises et africaines.",
            "tarif_min": 50000,
            "tarif_max": 500000,
            "caracteristiques": [
                "Sites vitrine & landing pages optimisés SEO",
                "Applications e-commerce avec paiement Mobile Money",
                "Applications mobiles Flutter & React Native",
                "Dashboards & ERP sur mesure",
                "Progressive Web Apps (PWA)",
            ],
            "technologies": [
                "React", "Vue.js", "Laravel", "Flutter", "Node.js", "PostgreSQL"
            ]
        },
        {
            "titre": "Infrastructure Réseau & Télécom",
            "slug": "infrastructure-reseau-telecom",
            "description_courte": "LAN, WAN, WiFi & câblage structuré",
            "description_longue": "Conception, déploiement et maintenance d'infrastructures réseau robustes pour entreprises, institutions et hôpitaux. Du câblage structuré à la fibre optique.",
            "tarif_min": 150000,
            "tarif_max": 2000000,
            "caracteristiques": [
                "Architecture LAN/WAN & VLAN sécurisés",
                "Déploiement WiFi professionnel Ubiquiti/Cisco",
                "VPN & accès distants sécurisés",
                "Câblage structuré Cat6/Cat6A & fibre optique",
                "Supervision réseau & maintenance préventive",
            ],
            "technologies": [
                "Cisco", "Ubiquiti", "Fortinet", "pfSense", "VMware", "Fibre"
            ]
        },
        {
            "titre": "Cybersécurité",
            "slug": "cybersecurite",
            "description_courte": "Audit, protection & conformité",
            "description_longue": "Protégez vos actifs numériques avec nos services de cybersécurité complets — de l'audit de vulnérabilités au déploiement de solutions SIEM, en passant par la sensibilisation des équipes.",
            "tarif_min": 100000,
            "tarif_max": 800000,
            "caracteristiques": [
                "Audit de sécurité & test de pénétration (pentest)",
                "Déploiement SIEM & SOC managé",
                "Antivirus entreprise & EDR centralisé",
                "Formation & sensibilisation des équipes",
                "Conformité RGPD & politiques de sécurité",
            ],
            "technologies": [
                "Nessus", "Metasploit", "Wazuh", "Splunk", "Fortinet", "Sophos"
            ]
        },
        {
            "titre": "Formation IT",
            "slug": "formation-it",
            "description_courte": "Certifiante, pratique & adaptée",
            "description_longue": "Des programmes de formation IT certifiants adaptés au marché africain — du débutant à l'expert. En présentiel, en ligne ou en mode hybride selon vos contraintes.",
            "tarif_min": 35000,
            "tarif_max": 150000,
            "caracteristiques": [
                "Formations certifiantes Cisco, Microsoft, AWS",
                "Ateliers pratiques & bootcamps intensifs",
                "Cours particuliers & coaching personnalisé",
                "E-learning & classes virtuelles",
                "Formations intra-entreprise sur mesure",
            ],
            "technologies": [
                "Cisco CCNA", "AWS", "Azure", "Linux", "Python", "React.js"
            ]
        },
        {
            "titre": "Marketing Digital & Communication",
            "slug": "marketing-digital-communication",
            "description_courte": "SEO, réseaux sociaux & publicité",
            "description_longue": "Développez votre présence digitale et boostez votre croissance avec nos stratégies marketing 360° adaptées au contexte béninois et aux marchés africains.",
            "tarif_min": 50000,
            "tarif_max": 300000,
            "caracteristiques": [
                "Stratégie SEO & référencement naturel",
                "Gestion réseaux sociaux & community management",
                "Campagnes Google Ads & Meta Ads",
                "Création de contenu & brand storytelling",
                "Emailing & marketing automation",
            ],
            "technologies": [
                "Google Ads", "Meta Ads", "SEMrush", "Mailchimp", "Canva", "Analytics"
            ]
        },
        {
            "titre": "Conseil & Consulting IT",
            "slug": "conseil-consulting-it",
            "description_courte": "Audit digital & stratégie SI",
            "description_longue": "Bénéficiez de l'expertise de nos consultants pour accélérer votre transformation numérique — de l'audit de votre système d'information à la conduite du changement.",
            "tarif_min": 75000,
            "tarif_max": 500000,
            "caracteristiques": [
                "Audit digital & diagnostic système d'information",
                "Stratégie de transformation numérique",
                "AMOA & assistance à maîtrise d'ouvrage",
                "Conduite du changement & formation",
                "Schéma directeur informatique",
            ],
            "technologies": [
                "ITIL", "COBIT", "Agile", "Scrum", "TOGAF", "PMI"
            ]
        },
    ]
    
    
    for service_data in services_data:
        # Générer le slug automatiquement
        service, created = Service.objects.update_or_create(
            titre=service_data['titre'],
            defaults={
                'description_courte': service_data['description_courte'],
                'description_longue': service_data['description_longue'],
                'tarif_min': service_data['tarif_min'],
                'tarif_max': service_data['tarif_max'],
                'is_active': True,
            }
        )
        
        # Le slug sera généré automatiquement par la méthode save() du modèle
        
        print(f"{'Créé' if created else 'Mis à jour'}: {service.titre} (slug: {service.slug})")
        
        # Ajouter les caractéristiques et technologies
        for carac_texte in service_data['caracteristiques']:
            Caracteristique.objects.get_or_create(service=service, texte=carac_texte)
        
        for tech_nom in service_data['technologies']:
            Technologie.objects.get_or_create(service=service, nom=tech_nom)
    
    print(f"\nTotal services: {Service.objects.count()}")
    print(f"Total caractéristiques: {Caracteristique.objects.count()}")
    print(f"Total technologies: {Technologie.objects.count()}")

import_services_auto_slug()