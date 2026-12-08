## Prérequis

- Node.js 22.12 ou supérieur dans la branche 22
  (ou une version compatible avec Prisma 7).
- npm
- Git
- Une base PostgreSQL Neon accessible.

# 🌱 PlantCare

PlantCare est une application web permettant de gérer sa
collection de plantes et de suivre leur entretien au quotidien.

## Équipe

Projet réalisé dans le cadre du BUT MMI 3.

- Ethan
- Emeric

## Fonctionnalités

- Tableau de bord personnel
- Gestion des plantes (ajout, consultation, modification, suppression)
- Suivi de l'historique des entretiens
- Gestion de la fréquence d'arrosage
- Consultation de conseils d'entretien
- Tableau de bord administrateur
- Consultation des utilisateurs

## Technologies utilisées

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma 7
- PostgreSQL (Neon)
- Zod

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/SuperJajitas/mmi-plantcare.git
cd mmi-plantcare
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet en utilisant
le fichier `.env.example` comme modèle.

```env
DATABASE_URL=""
DATABASE_URL_POOLED=""
```

Renseigner les URL de connexion à la base PostgreSQL Neon :

- `DATABASE_URL` : connexion directe pour les migrations.
- `DATABASE_URL_POOLED` : connexion avec pooling pour l'application.

Les identifiants de connexion doivent être transmis en privé
entre les membres du projet.

Ne jamais versionner le fichier `.env`.

### 4. Générer le client Prisma

```bash
npx prisma generate
```

### 5. Appliquer les migrations

```bash
npx prisma migrate deploy
```

Cette commande applique les migrations existantes qui
n'ont pas encore été exécutées sur la base de données.

### 6. Initialiser les données (facultatif)

```bash
npx prisma db seed
```

Le seed initialise des données de démonstration :

- 3 utilisateurs
- 6 plantes
- 9 entretiens

Ne pas exécuter le seed inutilement sur la base partagée,
car certaines dates d'arrosage peuvent être réinitialisées.

### 7. Lancer le projet

```bash
npm run dev
```

L'application est accessible à l'adresse :

http://localhost:3000

## Commandes utiles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lancer le serveur de développement |
| `npm run build` | Compiler le projet |
| `npm run start` | Lancer le projet compilé |
| `npx prisma generate` | Générer le client Prisma |
| `npx prisma studio` | Consulter la base de données |
| `npx prisma migrate dev` | Créer une migration en développement |
| `npx prisma migrate deploy` | Appliquer les migrations existantes |
| `npx prisma db seed` | Initialiser les données de démonstration |

## Modèle de données

### User

Représente un utilisateur de l'application.

Un utilisateur possède plusieurs plantes et dispose
d'un rôle USER ou ADMIN.

### Plant

Représente une plante appartenant à un utilisateur.

Elle possède notamment un nom, une espèce, une description,
un emplacement et une fréquence d'arrosage.

### CareLog

Représente un entretien effectué sur une plante.

Les types d'entretien disponibles sont :

- Arrosage
- Fertilisation
- Rempotage
- Brumisation
- Traitement
- Autre

### Relations

- User 1 — N Plant
- Plant 1 — N CareLog

La suppression d'un utilisateur entraîne la suppression
de ses plantes et de leurs entretiens.

La suppression d'une plante entraîne la suppression
de ses entretiens.

## Architecture du projet

```text
app/
├── (public)/       # Pages publiques
├── (user)/         # Espace utilisateur
├── (admin)/        # Espace administrateur
├── actions/        # Server Actions
├── globals.css     # Styles globaux
└── layout.tsx      # Layout principal

components/         # Composants réutilisables
lib/                # Requêtes, connexion et validation
prisma/             # Schéma, migrations et seed
```

## Bonnes pratiques

- Lectures réalisées côté serveur avec Prisma.
- Écritures réalisées avec des Server Actions.
- Validation des données avec Zod.
- Utilisation de Suspense pour les données dynamiques.
- Variables d'environnement exclues du dépôt Git.
- Composants clients utilisés lorsque nécessaire.

## Organisation Git

- `main` : branche principale
- `ethan` : branche de développement d'Ethan
- `emeric` : branche de développement d'Emeric

## État du projet

Le projet est actuellement en cours de développement.

L'authentification est temporaire : les fonctionnalités
utilisateur utilisent un compte de démonstration.

Les routes administrateur ne sont pas encore protégées.

### Fonctionnalités à venir

- Authentification avec Better Auth
- Gestion des sessions et des permissions
- Ajout et gestion des entretiens
- Navigation et header communs
- Recherche et filtrage des plantes
- Amélioration de l'interface graphique
- Tests automatisés
- Déploiement sur Vercel




## Récupérer le travail de la séance 5 (Emeric)

La base de données Neon, le schéma Prisma, les migrations,
le seed et le CRUD des plantes sont déjà opérationnels.

Il n'est donc pas nécessaire de refaire les exercices
de la séance 5.


#### 1. Mettre à jour sa branche personnelle

Depuis le terminal du projet, avec un espace de travail propre :

```bash
git switch emeric
git pull origin emeric
git fetch origin
git merge origin/main
```

#### 2. Installer les nouvelles dépendances

```bash
npm install
```

#### 3. Configurer la connexion à Neon

Créer un fichier `.env` à la racine du projet en utilisant
`.env.example` comme modèle.

```env
DATABASE_URL=""
DATABASE_URL_POOLED=""
```

Demander à Ethan les deux URL de connexion en privé.

La base de données est commune aux deux développeurs.
Il n'est pas nécessaire de créer un nouveau projet Neon.

#### 4. Générer le client Prisma

```bash
npx prisma generate
```

Les migrations et le seed ont déjà été exécutés sur
la base commune. Il n'est pas nécessaire de les relancer.

#### 5. Lancer et vérifier le projet

```bash
npm run dev
```

Vérifier le fonctionnement des pages suivantes :

- http://localhost:3000/dashboard
- http://localhost:3000/mes-plantes
- http://localhost:3000/historique
- http://localhost:3000/administration

#### 6. Compte utilisateur temporaire

En attendant l'intégration de Better Auth, le compte
utilisateur est défini manuellement dans la fonction
`getCurrentUser()` du fichier `lib/data.ts`.

Pour travailler avec les plantes d'Emeric, remplacer
temporairement :

```ts
where: { email: "ethan@example.com" },
```

par :

```ts
where: { email: "emeric@example.com" },
```

Cette modification doit rester locale pour éviter
de modifier le compte de démonstration de la branche main.

#### 7. Continuer le développement

Travailler sur sa branche personnelle `emeric`.

Les prochaines fonctionnalités proposées pour Emeric sont :

- Ajout, modification et suppression des entretiens.
- Validation des formulaires avec Zod.
- Enregistrement des arrosages.
- Mise à jour de la date du dernier arrosage.
- Calcul du prochain arrosage.
- Amélioration de l'historique.

Fichiers principalement concernés :

- `app/actions/care-logs.ts`
- `app/(user)/historique/`
- `lib/data.ts`
- `lib/schemas.ts`
- `components/`

Pour enregistrer et envoyer son travail :

```bash
git add .
git commit -m "Ajout de la gestion des entretiens"
git push origin emeric
```

Vérifier avant chaque commit qu'aucun identifiant de
connexion ni aucune modification du compte temporaire
n'est inclus.