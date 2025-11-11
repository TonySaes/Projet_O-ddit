# 🚀 O-ddit API -- Plateforme de forum multidisciplinaire

## 📌 Description

O-ddit est une **API REST** développée avec **Node.js** et **Express**,
qui constitue la fondation d'une plateforme de forum dédiée aux experts
de différents domaines (sciences, technologie, arts, médecine, etc.).\
Elle permet la **gestion des utilisateurs, catégories, posts et
commentaires**, avec des mécanismes d'authentification et de validation
robustes.

Ce projet a été réalisé dans le cadre de la formation développeur web
et web mobile chez [O'clock](https://oclock.io/).

------------------------------------------------------------------------

## 🛠️ Stack technique

-   **Backend** : Node.js (Express 5)
-   **Base de données** : PostgreSQL
-   **ORM** : Sequelize
-   **Validation** : Joi
-   **Authentification** : JSON Web Tokens (JWT)
-   **Sécurité** :
    -   `express-xss-sanitizer` (prévention XSS)
    -   `argon2` (hash des mots de passe)
    -   `cors` (sécurité des requêtes cross-origin)
-   **Gestion de config** : dotenv
-   **Linting** : ESLint

------------------------------------------------------------------------

## 📂 Organisation du projet

    .
    ├── api/
    │   ├── controllers/       # Logique métier
    │   ├── middlewares/       # Middleware (erreurs, sécurité…)
    │   ├── migrations/        # Scripts de création et seed de la BDD
    │   ├── models/            # Modèles Sequelize
    │   ├── routers/           # Définition des routes de l’API
    │   ├── schemas/           # Schémas de validation Joi
    │   └── utils/             # Classe d’erreurs personnalisée
    ├── docs/
    │   ├── mcd/               # Modèle conceptuel de données (MCD)
    │   ├── mld/               # Modèle logique de données (MLD)
    │   ├── mpd/               # Modèle physique de données (MPD)
    │   ├── README.md          # Présentation du projet
    │   └── API.md             # Documentation technique de l’API
    ├── .env.example           # Exemple de fichier d’environnement
    ├── index.js               # Point d’entrée du serveur Express
    └── package.json

------------------------------------------------------------------------

## ⚙️ Installation et lancement

### 1. Prérequis

-   [Node.js ≥ 18](https://nodejs.org/)
-   [PostgreSQL ≥ 14](https://www.postgresql.org/)

### 2. Cloner le dépôt

``` bash
git clone https://github.com/O-clock-Cambridge/SB06-revisions-oddit-TonySaes.git
cd SB06-revisions-oddit-TonySaes
```

### 3. Installer les dépendances

``` bash
npm install
```

### 4. Configurer l'environnement

Créer un fichier `.env` à la racine avec au minimum :

``` env
PORT=3000
DB_CONNECTION_STRING=postgresql://user:password@localhost:5432/oddit
JWT_SECRET=super_secret_key
```

### 5. Créer et remplir la base de données

``` bash
npm run db:create
npm run db:seed
```
ou
``` bash
npm run db:reset
```

### 6. Lancer le serveur

``` bash
npm run dev
```

L'API sera disponible sur :\
👉 <http://localhost:3000/api>

------------------------------------------------------------------------

## 🚦 Fonctionnalités principales

### 👤 Utilisateurs

-   Inscription avec hash de mot de passe (argon2)
-   Connexion avec JWT
-   Gestion du profil

### 📂 Catégories

-   Création, lecture, mise à jour, suppression (CRUD)
-   Association de posts

### 📝 Posts

-   CRUD complet
-   Pagination
-   Système de tags

### 💬 Commentaires

-   Ajout de commentaires et réponses
-   Edition / suppression

### Label

- CRUD complet
- Association de posts


------------------------------------------------------------------------

## 🧪 Scripts utiles

  Commande              Description
  --------------------- ------------------------------------------
  `npm run dev`         Lance l'API en mode développement
  `npm run db:create`   Crée les tables en base
  `npm run db:seed`     Remplit la base avec des données de test
  `npm run db:reset`    Réinitialise totalement la base

------------------------------------------------------------------------

## 📖 Documentation

-   **Diagramme BDD** : disponible dans `/docs/API.md`
-   **Liste des routes** : incluse dans la documentation technique
-   **Validation des données** : assurée par Joi
-   **Gestion des erreurs** : middleware centralisé (`errorHandler`,
    `notFoundHandler`, etc.)
-   **Organisation du code** : architecture MVC
-   
------------------------------------------------------------------------

## 🚀 Améliorations possibles

-   Système de **modération** (rôles admin/modérateur avec schéma de permissions/ règles de modération)
-   **Statistiques** (nombre de posts, utilisateurs actifs...)

------------------------------------------------------------------------

## 👨‍💻 Auteur

Développé par **Tony Saes**\
📎 [Profil LinkedIn](https://www.linkedin.com/in/tony-saes-3a7a92366/)\
📎 [GitHub](https://github.com/TonySaes)
