## Design Specifications

### 1. Vision & identité visuelle

L'interface doit concilier la rapidité d'un outil métier moderne avec l'esthétique "Art Nouveau" de La Cigale.

- Palette de couleurs:
	- Primaire : Doré profond / Bronze
	- Secondaire : Crème / Papier vieilli
	- Accents : Vert émeraude (succès), Rouge opéra (erreur)

- Typographie:
	- Titres : police Serif (ex. Playfair Display)
	- Contenu : police Sans-Serif lisible (ex. Inter / Roboto)

- Style visuel: bordures fines, angles légèrement arrondis, éviter les ombres lourdes.

### 2. Architecture d'information & navigation

- Barre de navigation supérieure fixe avec trois onglets : `Liste`, `Kanban`, `Planning`.
- Barre d'outils contextuelle sous les onglets : recherche, filtres (date, statut) et bouton principal `Nouvelle Réservation`.

### 3. Composants CRUD (Formulaire)

- Modal latérale (side-drawer) pour création / édition afin de préserver le contexte.
- Ordre des champs :
	1. Nom de la réservation (obligatoire)
	2. Date (sélecteur de calendrier)
	3. Heure (créneaux de 15 min)
	4. Nombre de personnes (sélecteur +/-)
	5. Statut (En attente / En cours / Terminés)
	6. Commentaire (optionnel)
- Validation : bouton `Enregistrer` désactivé tant que les champs obligatoires ne sont pas remplis.

### 4. Contraintes métier & lisibilité

- L'information doit être scannable en moins de 2 secondes pendant le service.
- Nb personnes : affichage mis en avant (gras, taille augmentée, icône possible).
- Code couleur des statuts :
	- `en attente` : ambre/jaune
	- `en cours` : vert
	- `terminés` : gris

### 5. États d'interface (feedback)

- Loading : utiliser des skeletons (lignes ou cartes) pour éviter les sauts visuels.
- Empty state : illustration sobre et CTA `Ajouter une réservation`.
- Messages :
	- Succès : toast discret en bas à droite (ex. "Réservation confirmée").
	- Erreur : bannière rouge en haut de la modal (ex. "Erreur de connexion, veuillez réessayer").

### 6. Spécifications des vues

- Vue Liste : tableau compact ; lignes cliquables pour ouvrir l'édition.
- Vue Kanban : colonnes par statut ; cartes déplaçables (Drag & Drop) et appel `updateStatus()` côté DAL.
- Vue Planning : grille temporelle (heures) avec réservations affichées en blocs.