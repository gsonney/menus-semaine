# Menus de la semaine

Page statique publiée sur GitHub Pages : https://gsonney.github.io/menus-semaine/

## Mise à jour hebdomadaire

L'opérateur envoie une photo du tableau de la semaine (colonnes 2a…6a, S, D = lundi…dimanche).

1. Modifier **uniquement `semaine.js`** : `debut` = date du lundi, 7 jours.
   - Ligne du haut du tableau → `programme` (invités, sorties, événements).
   - Ligne du bas → `soir` (ou `midi` + `soir` si deux repas sont indiqués).
   - Astuces de recette / rappels → `notes`.
   - Chaque élément en `{ fr: "…", pt: "…" }` (portugais du Portugal) ; les prénoms et mots intraduisibles en simple chaîne.
2. Signaler à l'opérateur les passages de la photo dont la lecture est incertaine.
3. Vérifier le rendu (Playwright, FR et PT, ordinateur et mobile).

## Publication

Push direct sur `main` (choix de l'opérateur : publication immédiate sur GitHub Pages,
sans badge « Verified »). Message de commit en français.
