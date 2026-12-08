# Site vitrine · projet TOMSEN

Site simple : HTML + CSS + JavaScript, sans installation.

## Les fichiers

- `index.html` : la structure de la page (titres, zones vides).
- `style.css` : l'apparence (couleurs, tailles, mise en page).
- `donnees.json` : **tous les textes** (nom, liens, réalisations, documents...).
- `main.js` : lit `donnees.json` avec `fetch` et remplit la page.
- `documents/` : les fichiers à consulter ou télécharger.
- `apercu/` : pages qui affichent les fichiers Excel dans le navigateur.
- `images/` : logo et icônes.

## Modifier le contenu

Éditer `donnees.json` (attention aux guillemets et aux virgules).
Changer la couleur : variable `--accent` en haut de `style.css`.

## Tester en local

`fetch` ne marche pas en double-cliquant sur `index.html` : utiliser l'extension **Live Server** de VS Code.

## Publier sur GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Aperçus des fichiers Excel (facultatif)

`apercu/revue.html` et `apercu/cahier.html` sont générés par `outils/generer_apercus.py` (Python + openpyxl) à partir des fichiers Excel de `documents/`. À relancer seulement si les fichiers Excel changent.
