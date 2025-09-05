# MCD

## Version Mocodo

```
LABEL: code_label, nom, couleur
FABRIQUER, 11 LABEL, 0N UTILISATEUR
APPARTENIR, 0N CATEGORIE, 11 POST
CATEGORIE: code_categorie, nom, description
CREER, 11 CATEGORIE, 0N UTILISATEUR
CATEGORISE, 0N LABEL, 0N POST
POST: code_post, contenu
POSTER, 0N UTILISATEUR, 11 POST
UTILISATEUR: code_utilisateur, email, mot_de_passe, pseudo, role
REPONDRE, 11 COMMENTAIRE, 1N POST
COMMENTAIRE: code_commentaire, contenu
COMMENTER, 0N UTILISATEUR, 11 COMMENTAIRE
```

## Version schéma

![Schéma MCD](mcd.png)

