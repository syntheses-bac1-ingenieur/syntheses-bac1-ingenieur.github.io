# Synthèses de bac 1, ingénieur de gestion

Site : <https://syntheses-bac1-ingenieur.github.io/>

Onze synthèses interactives (comptabilité, mathématiques, microéconomie, statistique, droit civil, anglais, néerlandais), une page de vidéos et une page de commentaires. Site statique, servi par GitHub Pages : chaque envoi sur `main` le met à jour en une à trois minutes.

## Remplacer une vidéo

Ouvrir le sous-dossier voulu de `videos/`, puis **Add file → Upload files**, déposer un fichier `.mp4` du même nom (25 Mo au plus par cette voie) et valider avec **Commit changes**. Si un fichier manque, la page Vidéos renvoie vers la page d'origine de la vidéo.

Le droit civil et l'anglais existent en deux formats : `<nom>.mp4`, vertical, pour un téléphone tenu droit, et `<nom>-pc.mp4`, 16:9, pour les autres écrans. Le second se fabrique à partir du premier et se refait après chaque remplacement, en nommant la vidéo : `python3 outils/videos/pc.py 51` (droit) ou `python3 outils/videos/anglais.py futur` (anglais), puis `node outils/build.mjs`.

GitHub limite le site publié à 1 Go. Les vidéos en occupent presque tout : vérifier la taille de `videos/` avant d'en ajouter.

## Corriger une synthèse

Le contenu est dans `outils/sources/<page>/index.html`. Reconstruire avec `node outils/build.mjs <page>`, puis envoyer. Le détail est dans `outils/LISEZMOI.md`.

## Installer le site comme une application

Sur un Mac (macOS 14 ou plus récent), dans Safari : ouvrir le site, puis **Fichier → Ajouter au Dock**. Les cours se lisent ensuite sans connexion ; les vidéos et les commentaires demandent internet. L'application se met à jour seule après chaque publication.

## Commentaires

La page Commentaires affiche les *issues* de ce dépôt. Pour modérer : ouvrir l'onglet **Issues**, puis répondre, fermer, verrouiller ou supprimer.

Erreur repérée : Instagram [@krtl.erkan](https://www.instagram.com/krtl.erkan/).
