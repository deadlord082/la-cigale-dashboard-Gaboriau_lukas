# PRD — Product Requirements Document

## Objectif

Créer une interface de gestion (CRM) sobre et rapide pour l'équipe en salle afin de gérer les flux de réservations.

## Vision produit

Un outil métier permettant de visualiser et manipuler les réservations stockées sur Airtable sans avoir à utiliser directement l'interface Airtable.

## Fonctionnalités clés (V0)

- CRUD complet : créer, lire, modifier, supprimer une réservation.
- Vues : `Liste` (avec filtres), `Kanban` (par statut), `Planning` (jour/semaine).
- États UI : chargement, erreur, état vide.

## Contraintes de données

- `nom_resa` — string, obligatoire, min 2 caractères
- `date_resa` — string, format `dd/mm/yyyy`, obligatoire
- `heure_resa` — string, format `HHhMM`, obligatoire
- `nb_personne` — number, obligatoire, entier positif (1–20)
- `status` — enum : `en attentes` | `en cours` | `terminés` (défaut `en attentes`)
- `commentaire` — string, optionnel

## Objectifs business

- Réduire le temps de saisie d'une réservation à moins de 15 secondes pour les pics de service.

## Personas

- Maître d'hôtel : besoin d'une vue globale (Planning).
- Serveur : besoin de changer rapidement le statut d'une réservation.

## Critères d'acceptation

- Application mobile-first (utilisable sur tablette en salle).
