# API RESTful — Gestion des Approvisionnements

Projet d'examen — Licence 3 Génie Logiciel, ESP 221  
Stack : **Node.js · Express · Prisma (PostgreSQL) · Cloudinary · Swagger**

---

## Architecture

```
/src
  /config          → env, database, cloudinary, jwt, swagger
  /repository      → accès base de données (pattern Repository)
  /services        → logique métier
  /controllers     → réception/réponse HTTP
  /middlewares     → auth, validation, upload, erreurs
  /routes          → définition des routes + docs Swagger
  /utils           → AppError, uploader, password
  /validations     → schémas Zod
app.js             → configuration Express
server.js          → point d'entrée
/prisma            → schéma Prisma
```

---

## Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Copier le fichier d'environnement et le remplir
cp .env.example .env

# 3. Générer le client Prisma
npm run db:generate

# 4. Appliquer les migrations
npm run db:push

# 5. Lancer le serveur
npm run dev
```

---

## Variables d'environnement (.env)

| Variable | Description |
|---|---|
| `DATABASE_URL` | URL PostgreSQL (`postgresql://user:pass@host:5432/db`) |
| `JWT_SECRET` | Clé secrète JWT (access token) |
| `JWT_DURATION` | Durée du token (ex: `15m`) |
| `JWT_REFRESH_SECRET` | Clé secrète refresh token |
| `JWT_REFRESH_DURATION` | Durée du refresh token (ex: `30d`) |
| `CLOUDINARY_CLOUD_NAME` | Nom du cloud Cloudinary |
| `CLOUDINARY_API_KEY` | Clé API Cloudinary |
| `CLOUDINARY_API_SECRET` | Secret API Cloudinary |

---

## Documentation API

Disponible sur **http://localhost:3000/api-docs** après démarrage.

---

## Endpoints

### Auth
| Méthode | Route | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Créer un compte | Non |
| POST | `/api/auth/login` | Se connecter | Non |
| GET | `/api/auth/me` | Profil connecté | Oui |

### Fournisseurs
| Méthode | Route | Description |
|---|---|---|
| POST | `/api/fournisseurs` | Créer un fournisseur |
| GET | `/api/fournisseurs` | Liste tous les fournisseurs |
| GET | `/api/fournisseurs/:id` | Détail d'un fournisseur |
| PUT | `/api/fournisseurs/:id` | Modifier un fournisseur |
| DELETE | `/api/fournisseurs/:id` | Supprimer un fournisseur |

### Produits
| Méthode | Route | Description |
|---|---|---|
| POST | `/api/produits` | Créer un produit (image Cloudinary) |
| GET | `/api/produits` | Liste tous les produits |
| GET | `/api/produits/:id` | Détail d'un produit |
| PUT | `/api/produits/:id` | Modifier un produit |
| DELETE | `/api/produits/:id` | Supprimer un produit |
| PATCH | `/api/produits/:id/increment` | Incrémenter le stock |
| PATCH | `/api/produits/:id/decrement` | Décrémenter le stock (refuse si insuffisant) |

### Approvisionnements
| Méthode | Route | Description |
|---|---|---|
| POST | `/api/approvisionnements` | Créer (met à jour le stock auto) |
| GET | `/api/approvisionnements` | Liste tous les approvisionnements |
| GET | `/api/approvisionnements/:id` | Détail d'un approvisionnement |
| PUT | `/api/approvisionnements/:id` | Modifier un approvisionnement |
| DELETE | `/api/approvisionnements/:id` | Supprimer un approvisionnement |

---

## Règles métier

- **Stock jamais négatif** : le décrement est refusé (HTTP 400) si la quantité demandée dépasse le stock disponible.
- **Upload image Cloudinary** : envoi en `multipart/form-data`, stockage sur Cloudinary, lien enregistré en base.
- **Mise à jour stock automatique** : lors de la création d'un approvisionnement, le stock du produit est incrémenté dans la même **transaction Prisma**.
- **Authentification requise** : toutes les routes (sauf `register` et `login`) nécessitent un JWT Bearer.
