# Fixtures BENILAB - Livret d'Accueil 2025

Ce dossier contient les fixtures JSON avec le contenu du Livret d'Accueil 2025 de BENILAB SERVICES.

## Structure des Fixtures

```
fixtures/
├── pages/
│   ├── poles.json          # 5 pôles d'expertise
│   └── pages.json          # Pages statiques (Vision, Mission, Valeurs...)
├── programmes/
│   └── fixtures/
│       └── programmes.json # 10 programmes actifs
└── services/
    └── fixtures/
        ├── services.json   # 5 services (correspondent aux pôles)
        ├── caracteristiques.json  # Caractéristiques des services
        └── technologies.json      # Technologies utilisées
```

## Contenu des Fixtures

### Pôles d'Expertise (5)
1. **Incubation de Startups** - Accompagnement structuré de l'idée au lancement
2. **Coworking Space** - Espace de travail collaboratif équipé
3. **Formation aux Métiers du Numérique** - Programmes certifiants
4. **Consulting & Transformation Digitale** - Audit et stratégie
5. **Startup Studio** - Co-création de startups de A à Z

### Programmes (10)
1. **DigitalStartGo** - Entrepreneurs débutants
2. **Virtuose Business** - Entrepreneurs 1-3 ans
3. **StartupCrushLab** - Startups early-stage
4. **AfriLaunch** - Tous niveaux (IA)
5. **Level'Up** - Étudiants & professionnels
6. **Coder's4Africa** - Jeunes développeurs
7. **GeekCoding4Kids** - Enfants 8-16 ans
8. **SheTech** - Femmes & filles
9. **AgriBoost** - Agripreneurs
10. **Digital Booster** - Commerçants traditionnels

### Pages Statiques (7)
- Vision BENILAB 2025
- Mission BENILAB
- Nos Valeurs (6 valeurs)
- Nos Départements (6 départements)
- Notre Méthode de Travail (4 étapes)
- Nos Packs & Offres (6 packs)
- Nos Engagements (6 engagements)

## Commandes pour Charger les Fixtures

### Charger tout en une fois :
```bash
python manage.py loaddata pages/fixtures/poles.json
python manage.py loaddata pages/fixtures/pages.json
python manage.py loaddata programmes/fixtures/programmes.json
python manage.py loaddata services/fixtures/services.json
python manage.py loaddata services/fixtures/caracteristiques.json
python manage.py loaddata services/fixtures/technologies.json
```

### Ou via un script shell :
```bash
cd /media/roc/Users/user/Documents/react/benilabapp/back/benil
source ~/.benilabenv/bin/activate
python manage.py loaddata pages/fixtures/poles.json programmes/fixtures/programmes.json services/fixtures/*.json
```

## Notes Importantes

- Les fixtures utilisent des PK (Primary Keys) fixes pour éviter les conflits
- Les slugs sont générés automatiquement à la création
- Les dates sont fixées au 2025-01-01 pour cohérence
- Les fixtures `caracteristiques` et `technologies` dépendent des services (chargées après)

## Mise à jour des Données

Pour mettre à jour une fixture existante :
1. Modifier le fichier JSON correspondant
2. Supprimer les données existantes : `python manage.py shell` + `Model.objects.all().delete()`
3. Recharger : `python manage.py loaddata fichier.json`

Ou utiliser l'admin Django pour modifications ponctuelles.
