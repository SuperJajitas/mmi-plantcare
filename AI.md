# Journal d'utilisation de l'IA – PlantCare

## Utilisation générale

Dans le cadre du développement de PlantCare, nous utilisons principalement ChatGPT comme outil d'accompagnement.

Nous nous appuyons sur les notions, les structures et les exemples présentés en cours, notamment dans le projet Cinémathèque, pour les adapter à notre application.

L'IA intervient pour nous aider à comprendre certaines notions, générer des portions de code, adapter les exemples du cours à notre projet, résoudre des erreurs et vérifier nos implémentations.

Nous cherchons à conserver une architecture simple, cohérente avec le niveau attendu et les méthodes enseignées.

## Préparation du projet

**Outil :** ChatGPT

**Demandes :**
- Aide à l'organisation de l'arborescence du projet.
- Adaptation des structures vues en cours à PlantCare.
- Préparation des routes et des premières pages.
- Aide à l'organisation du dépôt Git.

**Éléments conservés :**
- L'organisation avec l'App Router de Next.js.
- La séparation des espaces public, utilisateur et administrateur.
- La structure générale des dossiers.

**Éléments adaptés ou écartés :**

Les propositions ont été adaptées aux besoins de PlantCare. Certaines fonctionnalités ont été reportées afin de conserver un projet réalisable et de suivre la progression du cours.

## Base de données et gestion des plantes

**Outil :** ChatGPT

**Demandes :**
- Adaptation des exemples Prisma du cours à notre modèle de données.
- Aide à la configuration de PostgreSQL avec Neon.
- Génération et adaptation du seed.
- Aide à l'implémentation du CRUD des plantes.
- Correction des erreurs TypeScript et Prisma.
- Vérification de la configuration Git.

**Éléments conservés :**
- L'utilisation de Prisma et PostgreSQL.
- La séparation entre les lectures dans `lib/` et les écritures dans les Server Actions.
- La validation des formulaires avec Zod.
- La réutilisation d'un formulaire pour la création et la modification.
- Les données de démonstration générées par le seed.

**Éléments adaptés ou écartés :**

Les exemples de la Cinémathèque ont été adaptés aux entités User, Plant et CareLog. Le seed a été adapté pour éviter les doublons lors de plusieurs exécutions.

Les modifications purement esthétiques ont été reportées afin de privilégier le fonctionnement de l'application.

## Authentification, sécurité et déploiement

**Outil :** ChatGPT

**Demandes :**
- Adaptation de l'implémentation Better Auth présentée en cours.
- Aide à la migration du modèle de données existant.
- Génération et adaptation des formulaires d'inscription et de connexion.
- Mise en place des vérifications de session et des autorisations.
- Adaptation du seed aux comptes Better Auth.
- Accompagnement pour le déploiement sur Vercel.
- Préparation des vérifications fonctionnelles et de sécurité.
- Aide à la rédaction du README et du présent journal.

**Éléments conservés :**
- La configuration Better Auth avec l'adaptateur Prisma.
- Les fonctions de vérification des sessions et des rôles.
- La protection à trois niveaux présentée en cours : proxy, lecture des données et Server Actions.
- La vérification du propriétaire des plantes côté serveur.
- Les scripts de génération et de migration Prisma pour Vercel.

**Éléments adaptés ou écartés :**

Une migration SQL adaptée a été générée avec l'aide de l'IA afin de conserver les utilisateurs et les plantes déjà présents dans la base de données.

Le seed a également été retravaillé pour créer les comptes Better Auth, hacher les mots de passe et éviter d'écraser les données existantes.

Nous avons écarté la réinitialisation de la base afin de préserver les données du projet.

Les fonctionnalités ont été vérifiées manuellement en local et en production, notamment l'authentification, le CRUD des plantes et les restrictions d'accès.

## Suivi

Ce journal sera complété au fur et à mesure du développement du projet.

Les propositions de l'IA doivent être relues, comprises, adaptées si nécessaire et testées avant leur intégration au projet. Les méthodes présentées en cours restent notre référence principale.