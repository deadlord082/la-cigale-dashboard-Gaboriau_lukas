C'est entendu. En tant que PO de La Cigale, j'ai bien intégré le document de référence du projet. Je valide la transition vers l'Étape C du workflow imposé.


Voici la transmission officielle pour l'Architecte Technique.

📨 Transmission à l'Architecte Technique
Objet : Initialisation de la stratégie technique - CRM La Cigale (Nantes)

Bonjour, en tant qu'Architecte de ce projet, ta mission est de rendre le développement possible sans improvisation technique. Tu dois garantir la robustesse de l'application tout en respectant une règle absolue de sécurité : aucun token Airtable ne doit apparaître dans le front-end ou le code source versionné.



📋 Tes actions immédiates :

Analyse du dossier : Prends connaissance du PRD.md, du BACKLOG.md et du RAID.md que je viens de finaliser.


Livrable attendu : Génère le fichier /docs/Architecture.md.


Décisions critiques à documenter :


Authentification : Propose un choix entre PAT (Personal Access Token) et OAuth avec tes critères.


Sécurité des secrets : Définis la stratégie pour les variables d'environnement (utilisation d'un .env.example).



Proxy vs Appels directs : Tranche sur la méthode de communication avec Airtable pour protéger les clés API.


Contrat DAL (Data Access Layer) : Définis les signatures logiques des fonctions CRUD (ex: getReservations(), updateStatus()) basées sur notre structure de données Airtable.


🗂️ Rappel de la structure de données cible :

Champs obligatoires : nom_resa (string), date_resa (dd/mm/yyyy), heure_resa (HHhMM), nb_personne (number), status.



Enums pour status : "en attentes", "en cours", "terminés".