# Architecture technique

## 1. Vision technique & stack

L'application est une interface rapide et sécurisée servant de pont entre l'équipe en salle et la base Airtable. Nous adoptons une architecture Client ↔ Server (proxy API) pour garantir la sécurité des accès.

Stack recommandée : Next.js (App Router) + Tailwind CSS + Lucide React (icons).

## 2. Décisions critiques

### 2.1 Authentification : PAT vs OAuth

- Choix : **PAT (Personal Access Token)**
- Justification : solution simple et adaptée pour une V0 interne. L'OAuth serait surdimensionné pour un usage unique/privé.

### 2.2 Stratégie de communication : Proxy (obligatoire)

- Tous les appels vers Airtable passent par une couche serveur (Next.js API routes ou micro-service) qui injecte le PAT. Flux : Client → Server Proxy → Airtable.

### 2.3 Gestion des secrets

- Utiliser un fichier `.env` local (à ajouter dans `.gitignore`). Fournir un `.env.example` dans le dépôt contenant les variables :

```env
AIRTABLE_PAT=your_token_here
AIRTABLE_BASE_ID=your_base_id
AIRTABLE_TABLE_NAME=Reservations
```

## 3. Contrat DAL (Data Access Layer)

Le DAL expose les fonctions suivantes (les composants UI ne doivent jamais appeler Airtable directement) :

- `getReservations(opts?) : Promise<Reservation[]>` — récupération (avec filtres/pagination)
- `createReservation(data) : Promise<Reservation>`
- `updateReservation(dataWithId) : Promise<Reservation>`
- `deleteReservation(id) : Promise<boolean>`
- `updateStatus(id, status) : Promise<Reservation>` — raccourci pour le Kanban

Modèle de données (TypeScript) :

```ts
interface Reservation {
  id?: string;
  nom_resa: string;        // obligatoire
  date_resa: string;      // dd/mm/yyyy
  heure_resa: string;     // HHhMM
  nb_personne: number;
  status: "en attentes" | "en cours" | "terminés";
  commentaire?: string;
}
```

## 4. Stratégie de résilience

- Cache / UX : utiliser SWR ou TanStack Query pour un rafraîchissement optimiste et un refetch on focus.
- Erreurs : le proxy doit transformer les erreurs Airtable en codes HTTP explicites (401, 404, 500).

## Data flow résumé

Client → `/api/reservations` (Next.js API routes) → Airtable API

Sécurité : validation Zod côté serveur avant appel à Airtable.