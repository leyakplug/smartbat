# smartBAT

> IA spécialisée BTP - Analyse de dossiers d'appel d'offres

## Overview

smartBAT est une plateforme SaaS d'intelligence artificielle dédiée aux entreprises du BTP (Bâtiment et Travaux Publics) dans les marchés francophones. Elle permet d'analyser, de scorer et de comparer les dossiers d'appels d'offres pour optimiser les réponses aux marchés publics et privés.

## Fonctionnalités principales

- **Extraction intelligente** - Extraction automatique des données clés depuis les PDFs d'appels d'offres
- **Analyse de conformité** - Vérification automatisée des pièces requises et des critères de sélection
- **Comparaison de dossiers** - Mise en parallèle de plusieurs réponses pour identifier les forces/faiblesses
- **Scoring de cohérence** - Évaluation de la cohérence interne des dossiers
- **Suggestions d'amélioration** - Recommandations pour optimiser les chances de sélection

## Tech Stack

| Composant | Technology |
|-----------|------------|
| Frontend | Next.js 14 (App Router, TypeScript) |
| Backend | FastAPI (Python 3.11+) |
| Base de données | PostgreSQL 15 |
| Vector Store | Qdrant |
| Object Storage | MinIO |
| Cache | Redis |
| Conteneurisation | Docker / Docker Compose |

## Statut du projet

**Phase 1: Setup** - Initialisation du projet et de l'infrastructure de base.

## Structure du projet

```
smartBAT/
├── .tmp/              # Fichiers temporaires de traitement
├── tools/             # Scripts Python d'exécution
├── workflows/         # SOPs et procédures
├── api/               # Backend FastAPI
├── web/               # Frontend Next.js
├── docker-compose.yml # Orchestration des services
└── .env               # Variables d'environnement (à configurer)
```

## Démarrage rapide

```bash
# Clone du projet
git clone <repo-url> smartBAT
cd smartBAT

# Configuration
cp .env.example .env
# Éditer .env avec vos valeurs

# Lancement des services
docker-compose up -d

# Accès
# - Web: http://localhost:3000
# - API: http://localhost:8000
# - MinIO: http://localhost:9000
```

## Licence

Propriétaire - Tous droits réservés