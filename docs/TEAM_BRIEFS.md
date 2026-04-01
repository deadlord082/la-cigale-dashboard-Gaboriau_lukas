
## Team Briefs — Instructions par rôle

- **Architecte Technique** : définir la stratégie de sécurité des secrets (`.env`) et concevoir le contrat DAL (fonctions CRUD, `updateStatus`).
- **UX/UI Designer** : produire une UI "Art Nouveau moderne" mais opérationnelle ; priorité sur la lisibilité du planning en service.
- **Dev Full-stack** : implémenter la stack choisie après un "stack check" ; architecture modulaire (séparation UI / DAL).
- **QA / Test** : préparer un plan de test couvrant la modification de statut et la persistance des données sur Airtable.

---

## Ordres de marche

### Pour le Dev Full-stack (ACTION)

1. Initialiser le dépôt avec un fichier ` .env.example ` contenant les variables nécessaires.
2. Implémenter la couche service Airtable (DAL) selon le contrat défini dans `ARCHITECTURE.md`.
3. Mettre en place la page principale avec le switch de vues (`Liste` / `Kanban`). Priorité : fluidité et respect du DAL (pas d'appels Airtable depuis le client).

### Pour QA / Test (PRÉPARATION)

1. Préparer un jeu de données de test sur Airtable (inclure cas limites : réservation avec 0 personne, date passée, etc.).
2. Rédiger `docs/Test_Plan.md` pour couvrir création, modification, suppression, et changement de statut.
