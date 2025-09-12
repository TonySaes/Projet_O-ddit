# MLD

## Conventions
- Tous les noms des tables et des colonnes doivent être en minuscules.
- Les espaces dans les noms de tables et de colonnes doivent être remplacés par des underscores (_).
- Les noms des tables et des colonnes doivent être explicites et refléter leur contenu.
- Les noms des tables et colones doivent être en anglais.

## Version texte

```
comment ( 
    id, 
    content, 
    #post_id, 
    #user_id
)
post ( 
    id, 
    content, 
    #user_id, 
    #theme_id
)
role ( 
    id, 
    name 
)
theme ( 
    id, 
    name, 
    description, 
    #user_id 
)
user ( 
    id, 
    email, 
    password, 
    username, 
    #role_id 
)
```
