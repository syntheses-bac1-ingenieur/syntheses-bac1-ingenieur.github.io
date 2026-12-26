# Atelier du site

Ce dossier fabrique le site ; il n'est pas publié (voir `.github/workflows/pages.yml`).

- `node outils/build.mjs` : reconstruit toutes les pages, en moins d'une seconde. La mise en ligne la relance elle-même : une source envoyée sans reconstruction est donc publiée quand même. Le numéro de version des feuilles et des scripts (`?v=…`) se calcule tout seul à partir de leur contenu.
- `node outils/essais/site.mjs` : contrôle à lancer avant chaque envoi. Il ouvre chaque page et chaque chapitre, et signale une erreur de script, une réponse ou un graphique perdu après un rechargement, deux numéros de version ou un index de recherche périmé. Il demande Playwright et sert le site lui-même.
- `sources/<page>/index.html` : contenu des synthèses. C'est ici qu'on corrige un texte.
- `pages/<page>.mjs` : fiche de chaque synthèse (chapitres, styles propres à la page).
- Graphiques à tracer du syllabus de microéconomie : le repère vierge se déduit tout seul du graphique du corrigé (`reperes` dans `pages/microeconomie-exercices.mjs`), avec des graduations régulières qui ne donnent pas la réponse. L'outil de dessin est à la fin de `sources/microeconomie-exercices/index.html`.
- `site/` : accueil, vidéos, commentaires, page 404. `site/donnees.mjs` : catalogue des synthèses. `site/videos.json` : liste des vidéos. `site/manifeste.py` : recense les fichiers présents dans `videos/`.
- `jeu/` : le jeu de révision, `lib.js` (tirages, figures), `moteur.js` (séances, correction, révision espacée) et `jeu.css` ; la page est `site/jeu.mjs`. Le contenu est dans `/jeu/cours/` et `/jeu/banque/`, chargé cours par cours. La progression reste dans le navigateur (`cabinet-bac1`). Contrôles : `node outils/essais/jeu-contenu.cjs` (contenu), `node outils/essais/jeu.cjs` (reprise), `node outils/essais/jeu.cjs droit 1` (joue tout un cours en répondant juste ; `0` : en répondant faux).
- `site/messages.py` : copie les messages des visiteurs (*issues* et réponses) dans `commentaires/messages.json` à chaque mise en ligne ; un nouveau message relance la mise en ligne. Après une modification : `python3 outils/essais/messages.py`.
- `videos/pc.py` : fabrique la version 16:9 (`-pc`) des vidéos verticales de droit. La page lit cette version dès que son affiche `videos/affiches/<nom>-pc.webp` existe et que le site est reconstruit.
- `videos/anglais.py` : la même chose pour les trois vidéos d'anglais. La scène 3D est redisposée (tableau à droite, titre et personnage à gauche) ; positions et vitesses y sont relevées sur les vidéos actuelles, donc une vidéo d'un autre décor demanderait de nouveaux relevés.
- `videos/situations.py` : ajoute aux vidéos de droit la scène « Mise en situation » (trois cas concrets, juste avant le quiz), dans les deux formats. Les textes sont dans `videos/situations.json` : corriger un cas, puis relancer avec le numéro de la vidéo. Le script repart toujours de la vidéo d'origine, relue dans l'historique git.
- `recherche.mjs` : index de recherche, à refaire dès qu'une section est ajoutée, supprimée, déplacée ou renommée. `partage.mjs` : image de partage, icônes, plan du site. Les deux demandent Playwright et le site servi sur le port 8765.
- `style/` : feuille commune, recettes de composants, icônes. `script/site.js` : script commun.
- `script/nombre.js` : lecture des nombres tapés dans les calculateurs (« 12.000 », « 12,5 »). Une saisie illisible ou ambiguë donne un message, jamais un résultat faux. Après une modification : `node outils/essais/nombre.mjs`.
- `script/melanger.js` : ordre des réponses des QCM, tiré au hasard. Une explication ne doit donc jamais citer une lettre (« réponse b ») : elle change à chaque affichage.
- `script/sauver.js` : garde les réponses écrites dans le navigateur, et avertit sous le champ quand l'enregistrement échoue.
- `script/synchro.js` et `site/progression.mjs` : progression commune à plusieurs appareils, reliés par un code. Copie chiffrée dans Firestore (projet dans `PROJET`, règles à coller dans la console : `synchro.rules`). Après une modification : `node outils/essais/synchro.mjs`.
- `script/sw.js` et `site/horsligne.py` : lecture des cours sans connexion, dans l'application installée seulement. La liste des fichiers se refait à chaque publication. Pour essayer en local : copier le site ailleurs et lancer `python3 outils/site/horsligne.py <copie>`.
- `objets/` : objets 3D (`npm i && bash bundle.sh`), affiches fixes (`node outils/objets/affiches.js`, avec Playwright et le site servi sur le port 8765). La 3D ne démarre que si l'appareil a une carte graphique utilisable ; sinon les affiches restent et s'animent en CSS (`couper` dans `script/site.js`).
- `polices/construire.py` : sous-ensembles de polices (licences dans `/assets/polices/`).
