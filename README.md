# La Cigale CRM — V0

Un outil métier rapide et sécurisé pour gérer les réservations du restaurant La Cigale via Airtable.

## 🎯 Objectif

Digitaliser la main courante de La Cigale afin d'optimiser le taux d'occupation des tables et réduire le temps de saisie d'une réservation à moins de 15 secondes.

## ✨ Fonctionnalités (V0)

- **US1 (P0)**: Liste des réservations du jour avec filtrage automatique
- **US2 (P0)**: Création de réservation via modal latérale
- **US4 (P1)**: Édition et suppression avec confirmations
- **US5 (P1)**: Champ commentaire optionnel (allergies, etc.)
- **US6 (P2)**: Récapitulatif automatique du nombre total de couverts
- **Pagination**: Navigation Next/Prev côté serveur (rate-limit mitigation)
- **Badges de statut**: Codage couleur (Jaune/Ambre, Vert forêt, Gris)
- **Proxy API sécurisé**: Token Airtable masqué côté serveur

## 🚀 Stack Technique

- **Next.js 14** (App Router)
- **React 18** + JSX
- **Tailwind CSS** pour le styling
- **SWR** pour le caching et la gestion d'état
- **Zod** pour la validation des données
- **Airtable API** (PAT — Personal Access Token)

## 📋 Prérequis

- Node.js 18+
- npm ou yarn
- Clés Airtable (PAT + Base ID)

## 🔧 Installation

```bash
# Cloner le repo et naviguer
cd c:\laragon\www\cigale

# Installer les dépendances
npm install

# Créer le fichier .env.local
cp .env.example .env.local
```

## 🔐 Configuration des secrets

Éditer `.env.local` et remplir :

```env
AIRTABLE_PAT=your_personal_access_token
AIRTABLE_BASE_ID=your_base_id
AIRTABLE_TABLE_NAME=Reservations
```

**Important** : `.env.local` est ignoré par Git. Ne jamais commiter les secrets.

## ▶️ Démarrage

```bash
# Mode développement (hot reload)
npm run dev

# Build pour production
npm build

# Lancer en production
npm start

# Exécuter les tests
npm test
```

L'app sera disponible à `http://localhost:3000`.

## 📊 Structure des données

Modèle `Reservation` (Airtable) :

```javascript
{
  id: string,                    // Généré par Airtable
  nom_resa: string,              // Minimum 2 caractères
  date_resa: "dd/mm/yyyy",       // Format strict
  heure_resa: "HHhMM",           // Ex: "09h30"
  nb_personne: number,           // 1–20
  status: enum,                  // "en attentes" | "en cours" | "terminés"
  commentaire?: string,          // Optionnel
  iso_date?: string,             // YYYY-MM-DD (normalisé serveur)
  iso_time?: string              // HH:MM (normalisé serveur)
}
```

## 🏗️ Architecture

### Data Flow

```
Frontend (React) 
  ↓
  → API Routes Next.js (/api/reservations)
    ↓
    → DAL (lib/airtable.js - Proxy)
      ↓
      → Airtable API (PAT sécurisé côté serveur)
```

### Contrat DAL (Data Access Layer)

- `getReservations(opts)` — Récupère les résas (avec filtrage et pagination)
- `createReservation(data)` — Crée une réservation
- `updateReservation(data)` — Met à jour une réservation
- `deleteReservation(id)` — Supprime une réservation
- `updateStatus(id, status)` — Shortcut pour changer le statut (Kanban)

### Composants clés

- `ReservationList` — Liste avec pagination, edit/delete
- `CreateReservationModal` — Formulaire création dans modal latérale
- `EditReservationModal` — Formulaire édition avec pré-remplissage
- `StatusBadge` — Badge coloré du statut
- `Modal` — Composant modal réutilisable

## 🔄 Gestion d'état

- **SWR** pour le caching et la révalidation optimiste
- Clés SWR par date : `/api/reservations?date=YYYY-MM-DD&pageSize=100`
- Refetch au changement de focus (crucial pour les nouvelles réservations en rush)

## ⚠️ Sécurité

- ✅ Token Airtable **jamais** en front-end
- ✅ Validation Zod sur toutes les entrées
- ✅ Codes d'erreur HTTP clairs (401, 404, 500)
- ✅ Variables d'env `.env.local` hors du repo

## 📱 Mobile First

L'interface est optimisée pour les tablettes en salle :
- Responsive design (Tailwind)
- Temps de scan ≤ 2 secondes
- Nombre de couverts en gros caractères
- Actions claires et rapides

## 🛣️ Roadmap (V1+)

- **US3 (P0)**: Vue Kanban avec Drag & Drop
- **Planning view**: Grille temporelle jour/semaine
- **Navigation tabs**: Bascule fluide entre vues
- Tests E2E avec Cypress
- Notifications toast (succès/erreur)
- Support multi-dates
- Historique des modifications

## 🧪 Tests

```bash
# Lancer les tests unitaires
npm test

# Tests spécifiques
npm test -- date.spec.ts
```

Couverture actuelle : helpers de date/heure + DAL parsing.

## 📞 Support

Voir `/docs/RAID.md` pour les risques et dépendances, et `TEAM_BRIEFS.md` pour l'organisation d'équipe.

---

**Dernière mise à jour** : 30 janvier 2026  
**Équipe** : Dev Full-stack | Architecte | UX/UI | QA  
**Vibe** : Art Nouveau moderne — Doré profond, clarté, rapidité.
