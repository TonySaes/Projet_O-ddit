# MCD

## Version Mocodo

```
REPONDRE, 11 COMMENTAIRE, 1N POST
COMMENTAIRE: code_commentaire, contenu
COMMENTER, 0N UTILISATEUR, 11 COMMENTAIRE

POST: code_post, contenu
POSTER, 0N UTILISATEUR, 11 POST
UTILISATEUR: code_utilisateur, email, mot_de_passe, pseudo
POSSEDER, 11 UTILISATEUR, 0N ROLE

CATEGORISE, 0N LABEL, 0N POST
LABEL: code_label, nom, couleur
FABRIQUER, 11 LABEL, 0N UTILISATEUR
APPARTENIR, 0N THEME, 11 POST
THEME: code_categorie, nom, description
CREER, 11 THEME, 0N UTILISATEUR
ROLE: code_role, nom

```

## Version schéma

![Schéma MCD](MCD.png)

