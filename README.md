# D&D Character Manager

Application web de gestion de fiches de personnages pour Donjons & Dragons développée dans le cadre d'un projet scolaire de Web API.

## Présentation

Cette application permet à un utilisateur de :

* créer un compte ;
* se connecter ;
* gérer ses fiches de personnage ;
* modifier les informations de ses personnages ;
* consulter ses personnages ;
* sauvegarder ses données dans une base PostgreSQL.

L'objectif principal du projet est de mettre en pratique :

* le développement frontend moderne avec React ;
* la création d'une API REST sécurisée ;
* la gestion d'une base de données relationnelle ;
* l'authentification JWT ;
* la conteneurisation avec Docker ;
* la sécurisation d'une application web.

---

## Stack Technique

### Frontend

* React
* Vite
* TypeScript
* Tailwind CSS
* Axios
* React Router

### Backend

* Node.js
* Express
* TypeScript
* Prisma ORM
* JWT
* bcrypt
* Zod

### Base de données

* PostgreSQL

### Infrastructure

* Docker
* Docker Compose
* Nginx Reverse Proxy

---

## Architecture

```txt
                Internet
                    │
                    ▼
              NGINX PROXY
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
    FRONTEND               BACKEND
                                │
                                ▼
                           POSTGRES
```

Tous les accès passent par le reverse proxy.

Le backend et la base de données ne sont pas exposés publiquement.

---

## Fonctionnalités

### Authentification

* Inscription utilisateur
* Connexion utilisateur
* Déconnexion
* JWT
* Protection des routes privées

### Gestion des personnages

* Création
* Consultation
* Modification
* Suppression
* Liste des personnages

### Fiche personnage

* Nom
* Race
* Classe
* Niveau
* Alignement
* Points de vie
* Classe d'armure
* Vitesse
* Force
* Dextérité
* Constitution
* Intelligence
* Sagesse
* Charisme
* Compétences
* Équipement
* Sorts
* Notes personnelles

---

## Sécurité

### Authentification

* JWT
* bcrypt pour le hashage des mots de passe

### Protection des routes

Chaque utilisateur ne peut accéder qu'à ses propres personnages.

### Validation

Toutes les données sont validées avec Zod.

### Protection XSS

* Validation des entrées utilisateur
* Nettoyage des champs texte
* Headers de sécurité

### Protection Bruteforce

* express-rate-limit
* Limitation des tentatives de connexion

### Protection CSRF

Le JWT est envoyé via le header Authorization.

Aucun cookie de session n'est utilisé.

### Headers HTTP

Helmet est utilisé pour :

* Content Security Policy
* X-Frame-Options
* X-Content-Type-Options
* Referrer Policy

---

## Structure du projet

```txt
dnd-character-app/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── Dockerfile
│
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── validators/
│   │   ├── services/
│   │   └── utils/
│   └── Dockerfile
│
├── proxy/
│   ├── nginx.conf
│   └── Dockerfile
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Installation

### Cloner le projet

```bash
git clone <repository-url>
cd dnd-character-app
```

### Configuration des variables d'environnement

Créer un fichier :

```bash
backend/.env
```

À partir de :

```env
DATABASE_URL=postgresql://user:password@database:5432/dnd_db
JWT_SECRET=your_secret_key
PORT=3000
```

---

## Lancement avec Docker

Construire et démarrer l'ensemble des services :

```bash
docker compose up --build
```

L'application sera disponible sur :

```txt
http://localhost
```

---

## API

### Authentification

```http
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
```

### Personnages

```http
GET /api/characters
GET /api/characters/:id
POST /api/characters
PUT /api/characters/:id
DELETE /api/characters/:id
```

---

## Modèle de données

### User

```ts
User {
  id: string
  email: string
  passwordHash: string
  createdAt: Date
}
```

### Character

```ts
Character {
  id: string
  userId: string

  name: string
  race: string
  characterClass: string

  level: number
  alignment: string

  hp: number
  armorClass: number
  speed: number

  strength: number
  dexterity: number
  constitution: number

  intelligence: number
  wisdom: number
  charisma: number

  skills: string[]
  equipment: string[]
  spells: string[]

  notes: string

  createdAt: Date
  updatedAt: Date
}
```

---

## Développement

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Prisma

Créer une migration :

```bash
npx prisma migrate dev
```

Ouvrir Prisma Studio :

```bash
npx prisma studio
```

---

## Tests

Vérifications minimales :

* Inscription
* Connexion
* Création de personnage
* Modification de personnage
* Suppression de personnage
* Protection des routes
* Isolation des données utilisateur
* Limitation des tentatives de connexion
* Lancement complet avec Docker

---

## Livrables

* Frontend React
* Backend Express
* Base PostgreSQL
* Docker Compose
* Reverse Proxy Nginx
* Documentation
* Fichier .env.example
* Migrations Prisma

---

## Auteur

Projet réalisé dans le cadre du cours de Web API.
