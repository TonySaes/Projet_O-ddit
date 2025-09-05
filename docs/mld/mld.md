# MLD

## Conventions
- Tous les noms des tables et des colonnes doivent être en minuscules.
- Les espaces dans les noms de tables et de colonnes doivent être remplacés par des underscores (_).
- Les noms des tables et des colonnes doivent être explicites et refléter leur contenu.
- Les noms des tables et colones doivent être en anglais.

## Version texte

```
label (
    id      -- entier auto-incrementé #PK
    name    -- chaîne de caractères
    color   -- chaîne de caractères (format hexadécimal)
    creator_id  -- entier #FK -> user.id
)
category (
    id          -- entier auto-incrementé #PK
    name        -- chaîne de caractères
    description -- texte
    position    -- entier
    user_id  -- entier #FK -> user.id
)
post (
    id          -- entier auto-incrementé #PK
    content     -- texte
    user_id     -- entier #FK -> user.id
    category_id -- entier #FK -> category.id
)
comment (
    id          -- entier auto-incrementé #PK
    content     -- texte
    post_id     -- entier #FK -> post.id
    user_id     -- entier #FK -> user.id
)
app_user (
    id          -- entier auto-incrementé #PK
    email       -- chaîne de caractères (unique)
    password    -- chaîne de caractères
    username    -- chaîne de caractères (unique)
    role        -- chaîne de caractères (valeurs possibles : 'admin', 'moderator', 'user')
)
post_label (
    post_id     -- entier #FK -> post.id
    label_id    -- entier #FK -> label.id
    PRIMARY KEY (post_id, label_id)
)
```
