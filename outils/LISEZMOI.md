# Atelier du site

Ce dossier fabrique le site ; il n'est pas publié (voir `.github/workflows/pages.yml`).

- `node outils/build.mjs` : reconstruit toutes les pages ; `node outils/build.mjs statistique` : une seule.
- `sources/<page>/index.html` : contenu des synthèses. C'est ici qu'on corrige un texte.
- `pages/<page>.mjs` : fiche de chaque synthèse (chapitres, styles propres à la page).
- `style/` : feuille commune, recettes de composants, icônes. `script/site.js` : script commun.
- `objets/` : objets 3D (`npm i && bash bundle.sh`), affiches fixes (`affiches.js`).
- `polices/construire.py` : sous-ensembles de polices (licences dans `/assets/polices/`).
