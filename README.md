# PlantCare

PlantCare est une application web permettant de gérer sa collection de plantes et de suivre leur entretien au quotidien.

Elle s'adresse aux amateurs de plantes, débutants comme passionnés, souhaitant organiser leur collection et mieux suivre leurs entretiens.

## Déploiement

L'application est accessible en ligne :

**https://mmi-plantcare.vercel.app**

L'application est hébergée sur Vercel et utilise une base de données PostgreSQL hébergée sur Neon.

## Équipe

Projet réalisé dans le cadre du BUT MMI 3.

- Ethan
- Emeric

## Fonctionnalités

- Inscription, connexion et déconnexion
- Gestion des sessions utilisateur
- Tableau de bord personnel
- Gestion des plantes (ajout, consultation, modification, suppression)
- Consultation de l'historique des entretiens
- Gestion de la fréquence d'arrosage
- Consultation de conseils d'entretien
- Gestion des rôles USER et ADMIN
- Tableau de bord administrateur
- Consultation des utilisateurs par un administrateur
- Protection des routes et des actions serveur
- Isolation des données de chaque utilisateur

## Technologies utilisées

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma 7
- PostgreSQL (Neon)
- Zod
- Better Auth
- Vercel

## Prérequis

- Node.js 22.12 ou supérieur dans la branche 22 (ou une version compatible avec Prisma 7).
- npm
- Git
- Une base PostgreSQL Neon accessible.

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/SuperJajitas/mmi-plantcare.git
cd mmi-plantcare
```

### 2. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet en utilisant le fichier `.env.example` comme modèle.

```env
DATABASE_URL=""
DATABASE_URL_POOLED=""

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

SEED_ETHAN_PASSWORD=
SEED_EMERIC_PASSWORD=
SEED_ADMIN_PASSWORD=
```

Description des variables :

| Variable | Utilité |
| --- | --- |
| `DATABASE_URL` | Connexion directe à PostgreSQL pour les migrations |
| `DATABASE_URL_POOLED` | Connexion avec pooling pour l'application |
| `BETTER_AUTH_SECRET` | Secret utilisé par Better Auth |
| `BETTER_AUTH_URL` | URL de l'application |
| `SEED_ETHAN_PASSWORD` | Mot de passe du compte de test Ethan |
| `SEED_EMERIC_PASSWORD` | Mot de passe du compte de test Emeric |
| `SEED_ADMIN_PASSWORD` | Mot de passe du compte administrateur de test |

Pour générer un nouveau secret Better Auth si nécessaire :

```bash
npx auth@latest secret
```

Les identifiants de connexion et les secrets doivent être transmis en privé entre les membres du projet.

Ne jamais versionner le fichier `.env`.

### 3. Installer les dépendances

```bash
npm install
```

### 4. Générer le client Prisma

```bash
npx prisma generate
```

Le client Prisma est également généré automatiquement après l'installation des dépendances grâce au script `postinstall`.

### 5. Appliquer les migrations

```bash
npx prisma migrate deploy
```

Cette commande applique les migrations existantes qui n'ont pas encore été exécutées sur la base de données.

### 6. Initialiser les données (facultatif)

```bash
npx prisma db seed
```

Le seed prévoit les données de démonstration suivantes :

- 3 utilisateurs
- 6 plantes
- 9 entretiens

Les mots de passe des comptes de test sont récupérés depuis les variables d'environnement et doivent contenir au minimum 8 caractères.

Ils sont hachés avec Better Auth avant leur enregistrement.

Le seed vérifie les données existantes afin d'éviter les doublons. Il conserve les dates d'arrosage déjà renseignées et les mots de passe des comptes déjà initialisés.

Il n'est pas nécessaire de relancer le seed si la base partagée est déjà initialisée.

### 7. Lancer le projet

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:3000

## Comptes de test

| Nom | Adresse e-mail | Rôle |
| --- | --- | --- |
| Ethan | ethan@example.com | USER |
| Emeric | emeric@example.com | USER |
| Admin | admin@example.com | ADMIN |

Les mots de passe des comptes de test sont communiqués en privé aux membres du projet et à l'enseignant.

Il est également possible de créer un nouveau compte depuis la page d'inscription.

Chaque nouveau compte possède automatiquement le rôle USER.

## Commandes utiles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lancer le serveur de développement |
| `npm run build` | Appliquer les migrations et compiler le projet |
| `npm run start` | Lancer le projet compilé |
| `npm run lint` | Vérifier le code avec ESLint |
| `npx tsc --noEmit` | Vérifier les erreurs TypeScript |
| `npx prisma generate` | Générer le client Prisma |
| `npx prisma studio` | Consulter la base de données |
| `npx prisma validate` | Vérifier le schéma Prisma |
| `npx prisma migrate status` | Vérifier l'état des migrations |
| `npx prisma migrate dev` | Créer une migration en développement |
| `npx prisma migrate deploy` | Appliquer les migrations existantes |
| `npx prisma db seed` | Initialiser les données de démonstration |

## Modèle de données

### User

Représente un utilisateur de l'application.

Un utilisateur possède un identifiant de type String, un nom, une adresse e-mail et un rôle USER ou ADMIN.

Un utilisateur peut posséder plusieurs plantes.

### Plant

Représente une plante appartenant à un utilisateur.

| Champ | Type |
| --- | --- |
| id | Int |
| name | String |
| specie | String |
| description | String |
| image | String facultatif |
| location | String |
| wateringFrequency | Int |
| lastWateredAt | DateTime facultatif |
| createdAt | DateTime |
| userId | String |

### CareLog

Représente un entretien effectué sur une plante.

| Champ | Type |
| --- | --- |
| id | Int |
| type | CareType |
| description | String |
| date | DateTime |
| plantId | Int |

Les types d'entretien disponibles sont :

- Arrosage
- Fertilisation
- Rempotage
- Brumisation
- Traitement
- Autre

### Authentification

Better Auth utilise également trois modèles :

- `Session` : gestion des sessions utilisateur.
- `Account` : gestion des comptes d'authentification et stockage des mots de passe hachés.
- `Verification` : gestion des données de vérification.

### Relations

- User 1 — N Plant
- Plant 1 — N CareLog
- User 1 — N Session
- User 1 — N Account

La suppression d'un utilisateur entraîne la suppression de ses plantes, de leurs entretiens, de ses sessions et de ses comptes d'authentification.

La suppression d'une plante entraîne la suppression de ses entretiens.

## Architecture du projet

```text
app/
├── (public)/       # Pages publiques
├── (user)/         # Espace utilisateur
├── (admin)/        # Espace administrateur
├── actions/        # Server Actions
├── api/
│   └── auth/       # API Better Auth
├── globals.css     # Styles globaux
└── layout.tsx      # Layout principal

components/         # Composants réutilisables
lib/                # Logique et accès aux données
prisma/             # Schéma, migrations et seed
proxy.ts            # Protection initiale des routes
```

### Principaux fichiers du dossier lib

| Fichier | Utilité |
| --- | --- |
| `db.ts` | Connexion à la base de données |
| `data.ts` | Lecture des données |
| `plants.ts` | Fonctions liées aux plantes |
| `schemas.ts` | Schémas de validation Zod |
| `auth.ts` | Configuration de Better Auth |
| `auth-client.ts` | Client Better Auth |
| `session.ts` | Vérification des sessions et des permissions |

## Routes de l'application

### Pages publiques

| Route | Description |
| --- | --- |
| `/` | Accueil |
| `/conseils` | Conseils d'entretien |
| `/connexion` | Connexion |
| `/inscription` | Création d'un compte |

### Espace utilisateur

| Route | Description |
| --- | --- |
| `/dashboard` | Tableau de bord personnel |
| `/mes-plantes` | Liste des plantes |
| `/mes-plantes/nouvelle` | Ajout d'une plante |
| `/mes-plantes/[id]` | Détail d'une plante |
| `/mes-plantes/[id]/modifier` | Modification d'une plante |
| `/historique` | Historique des entretiens |

Ces pages nécessitent une connexion.

Les routes dynamiques permettent de consulter ou de modifier une plante à partir de son identifiant.

Une plante inexistante ou appartenant à un autre utilisateur entraîne une erreur 404 pour les identifiants ordinaires.

### Espace administrateur

| Route | Description |
| --- | --- |
| `/administration` | Tableau de bord administrateur |
| `/administration/utilisateurs` | Liste des utilisateurs |

Ces pages sont réservées aux comptes possédant le rôle ADMIN.

## Authentification et sécurité

L'authentification est gérée avec Better Auth et repose sur les sessions utilisateur.

La protection de l'application est organisée à trois niveaux.

### 1. Proxy

Le fichier `proxy.ts` vérifie la présence d'un cookie de session avant l'accès aux routes privées.

En l'absence de cookie, l'utilisateur est redirigé vers la page de connexion.

### 2. Lecture des données

Les fonctions du fichier `lib/session.ts` permettent de vérifier la validité de la session et les permissions de l'utilisateur.

Les requêtes personnelles sont filtrées à partir de l'identifiant de l'utilisateur connecté.

Les données administratives nécessitent le rôle ADMIN.

### 3. Server Actions

Les actions de création, de modification et de suppression des plantes vérifient la session côté serveur.

Les données reçues sont validées avec Zod.

Lors d'une modification ou d'une suppression, l'action vérifie que la plante appartient bien à l'utilisateur connecté.

L'identité du propriétaire provient de la session et non du formulaire.

## Bonnes pratiques

- Lectures réalisées côté serveur avec Prisma.
- Écritures réalisées avec des Server Actions.
- Validation des données des plantes avec Zod.
- Utilisation de Suspense pour les données dynamiques.
- Variables d'environnement exclues du dépôt Git.
- Composants clients utilisés lorsque nécessaire.
- Vérification des permissions côté serveur.
- Mots de passe stockés sous forme hachée.
- Isolation des données utilisateur.
- Migrations Prisma versionnées.

## Déploiement sur Vercel

Le projet est déployé depuis la branche `main` du dépôt GitHub.

Les variables d'environnement nécessaires en production sont :

```env
DATABASE_URL=
DATABASE_URL_POOLED=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=https://mmi-plantcare.vercel.app
```

Les variables liées au seed ne sont pas nécessaires au fonctionnement de l'application en production.

Les scripts suivants permettent de préparer automatiquement le projet lors du déploiement :

```json
"postinstall": "prisma generate",
"build": "prisma migrate deploy && next build"
```

La base de données Neon est commune aux environnements local et de production.

Il est donc important de prévenir son binôme avant toute modification du schéma et de ne pas réinitialiser la base de données.

## Organisation Git

- `main` : branche principale et branche de production.
- `ethan` : branche de développement d'Ethan.
- `emeric` : branche de développement d'Emeric.

Chaque membre travaille sur sa branche personnelle avant d'intégrer ses modifications dans la branche principale.

## État du projet

Dernière mise à jour : 10 décembre 2026.

L'application est actuellement disponible en ligne dans une première version fonctionnelle.

### Fonctionnalités opérationnelles

- [x] Connexion à PostgreSQL avec Prisma
- [x] Modèle de données et migrations
- [x] Données de démonstration
- [x] Inscription
- [x] Connexion et déconnexion
- [x] Gestion des sessions
- [x] Tableau de bord personnel
- [x] Liste des plantes
- [x] Ajout d'une plante
- [x] Consultation d'une plante
- [x] Modification d'une plante
- [x] Suppression d'une plante
- [x] Validation des formulaires de plantes
- [x] Consultation de l'historique des entretiens
- [x] Gestion des rôles
- [x] Protection des routes et des actions
- [x] Tableau de bord administrateur
- [x] Déploiement sur Vercel

### Validation du jalon J2

Les vérifications manuelles suivantes ont été réalisées le 10 décembre 2026.

| Critère | État |
| --- | --- |
| URL Vercel fonctionnelle | Validé |
| Inscription et connexion en production | Validé |
| CRUD des plantes en production | Validé |
| Persistance des données après rechargement | Validé |
| Route dynamique fonctionnelle | Validé |
| Erreur 404 pour une plante inexistante testée | Validé |
| Restrictions d'accès utilisateur et administrateur | Validé |

Des vérifications complémentaires ont également été réalisées en local afin de contrôler l'isolation des données et le refus de suppression d'une plante appartenant à un autre utilisateur.

### Fonctionnalités à venir

- [ ] Ajout, modification et suppression des entretiens
- [ ] Enregistrement des arrosages
- [ ] Mise à jour de la date du dernier arrosage
- [ ] Calcul du prochain arrosage
- [ ] Amélioration de l'historique
- [ ] Gestion du profil utilisateur
- [ ] Recherche et filtrage des plantes
- [ ] Gestion des images
- [ ] Amélioration de l'interface graphique
- [ ] Adaptation aux différents formats d'écran
- [ ] Tests automatisés
- [ ] Optimisation des performances
- [ ] Amélioration de l'accessibilité et du référencement

L'interface graphique reste provisoire. La priorité actuelle est le fonctionnement des fonctionnalités principales et la sécurité de l'application.

## Utilisation de l'IA

L'utilisation de l'intelligence artificielle dans le cadre du développement est documentée dans le fichier [AI.md](AI.md).