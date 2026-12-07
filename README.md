# Site vitrine · projet TOMSEN

Site statique (HTML/CSS/JS, sans installation) à héberger sur GitHub Pages.

## Personnaliser
Tout le contenu se modifie dans **`config.js`** : nom, rôle, liens (GitHub, LinkedIn, e-mail, portfolio : un lien vide est masqué), couleurs (`theme`), textes, chiffres clés, réalisations, documents. Aucun autre fichier à toucher.

## Remplacer un document
1. Remplacez le fichier dans `documents/` en gardant le même nom (ou adaptez `config.js`).
2. Regénérez les aperçus des xlsx : `pip install openpyxl` puis `python3 outils/generer_apercus.py`.
3. Pour le PDF de la stratégie : exportez le docx en PDF vers `documents/strategie-de-test-p11.pdf`.
4. Refaites le zip `documents/livrables-tomsen.zip` si vous l'utilisez.

## Publier sur GitHub Pages
1. Créez un dépôt et déposez-y le contenu de ce dossier (`index.html` à la racine).
2. Dépôt → **Settings → Pages** → Source : *Deploy from a branch* → `main` / `/ (root)` → Save.
3. Le site sera sur `https://<pseudo>.github.io/<depot>/` ; ajoutez ce lien à votre portfolio.

## Tester en local
Ouvrez `index.html`, ou `python3 -m http.server` puis http://localhost:8000.

Attention : tout ce qui est dans `documents/` devient public. Relisez-les (noms, données) avant publication.
