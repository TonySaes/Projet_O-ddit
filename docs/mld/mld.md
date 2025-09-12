# MLD

## Conventions
- Tous les noms des tables et des colonnes doivent être en minuscules.
- Les espaces dans les noms de tables et de colonnes doivent être remplacés par des underscores (_).
- Les noms des tables et des colonnes doivent être explicites et refléter leur contenu.
- Les noms des tables et colones doivent être en anglais.

## Version texte

```
comment ( 
    id, --entier auto-incrémenté #PK
    content, --texte
    #post_id, --entier, #FK
    #user_id --entier, #FK
)
post ( 
    id, --entier auto-incrémenté #PK
    content, --texte
    #user_id, --entier, #FK
    #theme_id --entier, #FK
)
role ( 
    id, --entier auto-incrémenté #PK
    name -- chaîne de caractères
)
theme ( 
    id, --entier auto-incrémenté #PK
    name, -- chaîne de caractères
    description, -- texte
    #user_id --entier, #FK
)
user ( 
    id, --entier auto-incrémenté #PK
    email, -- chaîne de caractères
    password, -- chaîne de caractères
    username, -- chaîne de caractères
    #role_id --entier, #FK
)
label ( 
    id, --entier auto-incrémenté #PK
    name, -- chaîne de caractères
    color, -- chaîne de caractères (couleur au format héxadécimal)
    #user_id --entier, #FK
)
post_has_label ( 
    id, --entier auto-incrémenté #PK
    #post_id, --entier, #FK
    #label_id --entier, #FK
)
```
