# RAID — Risques, Actions, Issues, Dépendances

## Principaux risques

- **Exposition du token Airtable** — risque critique : le PAT ne doit jamais être exposé dans le code client.
- **Latence / disponibilité Airtable** — peut impacter l'expérience pendant les pics.

## Hypothèses

- L'équipe utilise des tablettes/ordinateurs avec une connexion internet raisonnable.

## Dépendances

- Disponibilité de la base Airtable et accès au PAT / ID de base pour l'initialisation.

## Détails & mitigations

- **R1 — Rate limit** : Airtable impose ~5 requêtes/sec.
	- Mitigation : mettre en place un cache court côté serveur/client (ex. 2s) et pagination.

- **R2 — Format des dates** : les dates stockées en `dd/mm/yyyy` compliquent les tris chronologiques.
	- Mitigation : normaliser / convertir en ISO (`YYYY-MM-DD`) côté serveur pour tri/filtrage.
