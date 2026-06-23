# 🌍 Reservia — Next.js 14

Plateforme de réservation de voyages construite avec **Next.js 14 App Router**, **Prisma + SQLite**, **NextAuth.js**, **Bootstrap 5** et **next/image**.

> **⚡ Zéro configuration** : la base SQLite est créée et peuplée automatiquement au premier lancement.

---

## 🚀 Installation & démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Initialiser la BDD (crée dev.db + seed)
npx prisma db push
node prisma/seed.js

# 3. Lancer en développement
npm run dev
```

**Ou en une commande** :
```bash
npm install && npx prisma db push && node prisma/seed.js && npm run dev
```

→ Ouvrir **http://localhost:3000**

### Comptes démo

| Rôle  | Email                 | Mot de passe |
|-------|-----------------------|--------------|
| 👤 User  | demo@reservia.com  | user123      |
| 🛡️ Admin | admin@reservia.com | admin123     |

---

## 📁 Structure du projet

```
src/
├── app/
│   ├── layout.tsx                    ← Root layout (Bootstrap, NextAuth Provider)
│   ├── page.tsx                      ← Homepage (SSG + ISR)
│   ├── providers.tsx                 ← SessionProvider client
│   │
│   ├── destinations/
│   │   ├── page.tsx                  ← Liste destinations (ISR revalidate:60)
│   │   ├── DestinationsClient.tsx    ← Filtres + pagination (Client)
│   │   └── [id]/
│   │       ├── page.tsx              ← Détail destination (SSR dynamic)
│   │       └── DetailClient.tsx      ← Galerie + booking form (Client)
│   │
│   ├── login/page.tsx                ← Connexion NextAuth
│   ├── register/page.tsx             ← Inscription
│   ├── account/page.tsx              ← Espace utilisateur (protégé)
│   │
│   ├── admin/
│   │   ├── layout.tsx                ← Protection admin serveur
│   │   ├── page.tsx                  ← Dashboard (SSR)
│   │   ├── destinations/page.tsx     ← CRUD destinations
│   │   ├── reservations/page.tsx     ← Toutes réservations
│   │   └── users/page.tsx            ← Liste utilisateurs
│   │
│   └── api/
│       ├── auth/[...nextauth]/       ← NextAuth handler
│       ├── auth/register/            ← POST inscription
│       ├── destinations/             ← GET liste / POST créer
│       ├── destinations/[id]/        ← GET / PUT / DELETE
│       ├── reservations/             ← GET mes resas / POST créer
│       ├── reservations/[id]/        ← DELETE annuler
│       └── admin/stats/ users/       ← Dashboard admin
│
├── components/
│   ├── common/Navbar.tsx             ← Client (session NextAuth)
│   ├── common/Footer.tsx             ← Server Component
│   ├── destinations/
│   │   ├── DestinationCard.tsx       ← next/image optimisé
│   │   └── SearchBar.tsx             ← Client Component
│   └── admin/AdminSidebar.tsx        ← Client Component
│
├── lib/
│   ├── prisma.ts                     ← Singleton Prisma
│   ├── auth.ts                       ← NextAuth config + helpers
│   └── utils.ts                      ← Helpers partagés
│
└── styles/globals.css                ← Design system CSS
```

---

## ✅ Justifications SSR / SSG / ISR (2 pts barème)

| Stratégie | Page | `export const` | Justification |
|-----------|------|---------------|---------------|
| **SSG** | Homepage (hero, features, stats) | `revalidate = 3600` | Contenu marketing statique, généré au build. Les données populaires sont mises à jour toutes les heures. |
| **ISR** | `/destinations` | `revalidate = 60` | Le catalogue de destinations est mis à jour par les admins. ISR garantit des données fraîches toutes les 60s sans bloquer les requêtes. |
| **SSR** | `/destinations/[id]` | `dynamic = 'force-dynamic'` | La page affiche le compteur de réservations en temps réel et les disponibilités. SSR garanti que chaque visiteur voit des données actualisées avant de réserver. |
| **SSR** | `/admin/*` | `dynamic = 'force-dynamic'` | Les stats et réservations changent constamment. SSR côté serveur + protection admin dans le layout. |

### Architecture Server vs Client Components

```
Server Components (pas de JS client)     Client Components ('use client')
─────────────────────────────────────    ──────────────────────────────────
page.tsx (homepage data fetching)        Navbar (session, dropdown)
/destinations/[id]/page.tsx              SearchBar (form state)
/admin/page.tsx (stats)                  DestinationsClient (filtres)
/admin/users/page.tsx                    DetailClient (galerie, booking)
Footer.tsx                               AccountPage (réservations)
                                         AdminDestinations (CRUD, modal)
                                         AdminReservations (filtres)
```

---

## 📊 Schéma de la base de données

```
┌──────────────────┐        ┌──────────────────────────┐        ┌──────────────────────┐
│      User        │        │      Reservation          │        │    Destination        │
├──────────────────┤        ├──────────────────────────┤        ├──────────────────────┤
│ id         PK    │◄───────│ userId         FK         │───────►│ id           PK      │
│ email  UNIQUE    │        │ destinationId  FK         │        │ name                 │
│ password  HASH   │        │ startDate                 │        │ country              │
│ name             │        │ endDate                   │        │ description          │
│ role  USER|ADMIN │        │ persons                   │        │ fullDesc             │
│ createdAt        │        │ totalPrice                │        │ basePrice   REAL     │
└──────────────────┘        │ status CONF|CANC|PEND     │        │ images      JSON[]   │
                            │ createdAt                 │        │ available   BOOL     │
                            └──────────────────────────┘        │ createdAt            │
                                                                │ updatedAt            │
                                                                └──────────────────────┘
Calcul : totalPrice = basePrice × persons × nbNuits
```

---

## 🛠️ Choix techniques

| Choix | Outil | Raison |
|-------|-------|--------|
| Framework | **Next.js 14 App Router** | SSR/SSG/ISR natifs, Server Components, Route Handlers |
| Auth | **NextAuth.js** | Intégration Next.js native, sessions JWT sécurisées, CredentialsProvider |
| ORM | **Prisma 5** | Type-safe, migrations, relations, DX excellent |
| BDD | **SQLite** | Zéro configuration, fichier local `dev.db`, ACID, migrable vers PostgreSQL |
| Images | **next/image** | WebP/AVIF automatique, lazy-loading, responsive srcset, placeholder blur |
| CSS | **Bootstrap 5 + CSS vars** | Grid responsive, design system personnalisé |
| Passwords | **bcryptjs** (coût 12) | Standard industrie |

### Optimisation next/image (1 pt barème)

Chaque `<Image>` dans le projet utilise :
- **`sizes`** : srcset responsive adapté au contexte (`33vw` sur grille, `100vw` sur hero)
- **`priority`** : sur l'image LCP (hero homepage, image principale détail)
- **`placeholder="blur"`** : sur les cards pour éviter le layout shift
- **`fill`** + `object-fit: cover` : pour les conteneurs à taille fixe
- **`quality={75}`** : compression optimale sur le hero

### Sécurité

- Mots de passe hashés bcrypt coût 12
- Routes admin protégées **côté serveur** dans `admin/layout.tsx` (redirect si non-admin)
- Route Handlers API : `getSession()` / `requireAdmin()` à chaque appel
- NextAuth JWT avec secret configurable

---

## 📡 API Routes (/app/api)

| Méthode | Route | Auth | Description |
|---------|-------|------|-------------|
| POST | `/api/auth/register` | ❌ | Inscription |
| * | `/api/auth/[...nextauth]` | ❌ | NextAuth (login, session, logout) |
| GET | `/api/destinations` | ❌ | Liste + filtres + pagination |
| POST | `/api/destinations` | 🛡️ Admin | Créer destination |
| GET | `/api/destinations/[id]` | ❌ | Détail |
| PUT | `/api/destinations/[id]` | 🛡️ Admin | Modifier |
| DELETE | `/api/destinations/[id]` | 🛡️ Admin | Supprimer |
| POST | `/api/reservations` | 🔒 User | Créer réservation |
| GET | `/api/reservations` | 🔒 User | Mes réservations (ou toutes si admin + `?all=1`) |
| DELETE | `/api/reservations/[id]` | 🔒 User | Annuler |
| GET | `/api/admin/stats` | 🛡️ Admin | KPI globaux |
| GET | `/api/admin/users` | 🛡️ Admin | Liste utilisateurs |
