# CHANGELOG — CRM La Cigale

Généré le : 2026-01-30

Ce document résume le travail d'implémentation réalisé durant la phase initiale (V0) du projet CRM La Cigale. Il liste les fichiers ajoutés/modifiés, les fonctionnalités implémentées, les tests, ainsi que les limitations connues et les étapes suivantes recommandées.

## Résumé — Vue d'ensemble

- Scaffold de l'application Next.js (App Router) avec Tailwind CSS.
- Mise en place d'une couche DAL côté serveur servant de proxy vers Airtable afin de garantir que le PAT reste côté serveur.
- Routes API CRUD principales (`/api/reservations`) implémentées et connectées à la DAL.
- Vue `Liste` côté client implémentée (US1), modales Créer/Modifier/Supprimer (US2, US4), pagination et récapitulatif du nombre total de couverts (US6).
- Ajout d'utilitaires serveur pour le parsing date/heure et de tests unitaires (Vitest).

## Fichiers ajoutés

- [docs/EXPERTS.md](docs/EXPERTS.md) — Synthèse des contributions des experts.
- [docs/CHANGELOG.md](docs/CHANGELOG.md) — (ce fichier)
- `.env.example` — Exemple de variables d'environnement (`AIRTABLE_PAT`, `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE_NAME`).
- `lib/airtable.js` — DAL côté serveur implémentant : `getReservations`, `createReservation`, `updateReservation`, `deleteReservation`, `updateStatus` et des helpers de gestion des dates (`parseDDMMYYYYToISO`, `parseHHhMMToISOTime`, `combineToISODateTime`, `formatISOToDDMMYYYY`).
- `app/api/reservations/route.js` — Route proxy GET/POST (filtre par date, `pageSize`, `offset`) ; validation Zod côté serveur pour POST.
- `app/api/reservations/[id]/route.js` — Route PUT/DELETE pour mise à jour et suppression.
- `components/ReservationList.jsx` — Vue Liste client utilisant SWR, pagination, total des couverts, contrôles Créer/Modifier/Supprimer.
- `components/CreateReservationModal.jsx` — Formulaire de création en side-drawer (conversion client -> dd/mm/yyyy et HHhMM avant POST).
- `components/EditReservationModal.jsx` — Formulaire d'édition en modal avec initialisation contrôlée.
- `components/Modal.jsx` — Composant modal générique (overlay et gestion des `pointer-events` corrigée).
- `components/StatusBadge.jsx` — Badge visuel pour les statuts (ambre/vert/gris).
- `tests/date.spec.ts` — Tests unitaires Vitest pour les helpers date/heure.

## Fichiers modifiés

- `package.json` — Ajout des scripts (`dev`, `build`, `test`) et ajustement de versions de dépendances pour résoudre des problèmes d'installation.
- `.gitignore` — Ajout de `.env` et `.next`.

## Fonctionnalités implémentées (mappées au backlog)

- US1 (P0) : Liste — Filtre automatique sur la date du jour, table avec lignes cliquables pour éditer.
- US2 (P0) : Création d'une réservation — Formulaire en modal avec validation Zod côté serveur via le proxy.
- US3 (P0) : Ébauche de Kanban prévue mais non implémentée (il reste le DnD et le `updateStatus`).
- US4 (P1) : Modification / Suppression — Flux implémentés ; suppression avec boîte de confirmation.
- US5 (P1) : Champ `commentaire` ajouté aux formulaires et persisté.
- US6 (P2) : Calcul du total des couverts effectué côté client à partir des enregistrements retournés.

## Tests

- Tests unitaires ajoutés pour les helpers date/heure (`tests/date.spec.ts`) avec Vitest.

## Corrections et résolutions

- Résolution de conflits de versions de dépendances (notamment Zod) et ajustement du `package.json`.
- Conversion de certains fichiers TypeScript en JavaScript pour corriger des erreurs d'import/syntaxe à l'exécution (la DAL reste côté serveur en JS pour éviter de bundler des secrets).
- Correction du comportement de l'overlay des modales pour permettre l'interaction avec les formulaires (`pointer-events`).
- Correction des chemins d'import pour les fichiers `.js` nécessaires à l'exécution.

## Limitations connues / Travaux en attente

- Kanban (US3) non implémenté : nécessite DnD + liaison `updateStatus` et finition visuelle.
- Barre de navigation (Liste / Kanban / Planning) à prévoir.
- Accessibilité et finition design (polices, tokens de couleurs exacts, skeletons, toasts) restent à finaliser conformément à `DESIGN_SPECS.md`.
- Gestion des limites de taux : la pagination et un cache court sont en place ; une stratégie de mise en file ou de cache plus robuste pourrait être nécessaire pour la production.

## Étapes recommandées suivantes

1. Ajouter un `README.md` à la racine du projet avec les instructions d'installation et de configuration des variables d'environnement.
2. Implémenter la vue Kanban avec drag & drop et la mise à jour `updateStatus` côté DAL + route API.
3. Ajouter des tests end-to-end (Cypress ou Playwright) pour les flux création/édition/suppression/changement de statut.
4. Préparer un jeu de données d'exemple dans Airtable pour la QA et documenter la procédure dans `/docs/Test_Plan.md`.

---
Ce changelog a été généré à partir des documents et de l'activité d'implémentation présents dans `/docs`.

