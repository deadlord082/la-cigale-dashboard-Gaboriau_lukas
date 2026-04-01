## Backlog (Priorisation)

| ID  | Priorité | User Story | Détails techniques |
|-----|:--------:|------------|-------------------|
| US1 | P0 | En tant que manager, je veux voir la liste des résas du jour. | Filtre automatique sur `date_resa = Today`. Utilisation du composant Liste.
| US2 | P0 | En tant que manager, je veux créer une réservation. | Validation des formats date/heure via Zod. Formulaire dans une modal latérale.
| US3 | P0 | En tant que serveur, je veux changer le statut via un Kanban. | Drag & Drop + mise à jour API immédiate via `updateStatus()`.
| US4 | P1 | En tant que manager, je veux modifier/supprimer une entrée. | Boîte de dialogue de confirmation pour la suppression.
| US5 | P1 | En tant que manager, je veux ajouter un commentaire (allergie). | Champ `commentaire` (textarea) optionnel.
| US6 | P2 | En tant que manager, je veux voir un récapitulatif du nombre de couverts. | Calcul automatique de la somme de `nb_personne`.