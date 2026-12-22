# Atelier du site

Ce dossier fabrique le site ; il n'est pas publié (voir `.github/workflows/pages.yml`).

- `node outils/build.mjs` : reconstruit toutes les pages ; `node outils/build.mjs statistique` : une seule. `V=3 node outils/build.mjs` change le numéro de version des feuilles et des scripts (à augmenter à chaque mise en ligne qui les modifie).
- `sources/<page>/index.html` : contenu des synthèses. C'est ici qu'on corrige un texte.
- `pages/<page>.mjs` : fiche de chaque synthèse (chapitres, styles propres à la page).
- `site/` : accueil, vidéos, commentaires, page 404. `site/donnees.mjs` : catalogue des synthèses. `site/videos.json` : liste des vidéos. `site/manifeste.py` : recense les fichiers présents dans `videos/`.
- `recherche.mjs` : index de recherche. `partage.mjs` : image de partage, icônes, plan du site. Les deux demandent Playwright et le site servi sur le port 8765.
- `style/` : feuille commune, recettes de composants, icônes. `script/site.js` : script commun.
- `objets/` : objets 3D (`npm i && bash bundle.sh`), affiches fixes (`affiches.js`).
- `polices/construire.py` : sous-ensembles de polices (licences dans `/assets/polices/`).
