# Synthèses de bac 1, ingénieur de gestion

Site : <https://syntheses-bac1-ingenieur.github.io/>

Onze synthèses interactives (comptabilité, mathématiques, microéconomie, statistique, droit civil, anglais, néerlandais), une page de vidéos et une page de commentaires. Site statique, servi par GitHub Pages : chaque envoi sur `main` le met à jour en une à trois minutes.

## Ajouter une vidéo

Ouvrir le dossier `videos/`, puis **Add file → Upload files**, déposer le fichier `.mp4` (25 Mo au plus par cette voie) et valider avec **Commit changes**. Le sous-dossier est libre, seul le nom compte. Fichiers attendus :

- microéconomie : les 24 fichiers `01-rarete-et-cout-d-opportunite.mp4` à `24-biens-complementaires-et-substituts.mp4` (le préfixe `micro-` est accepté) ;
- anglais : `passe.mp4`, `futur.mp4`, `vocabulaire.mp4` ;
- droit civil : `51-registre-des-hypotheques.mp4`.

Tant qu'un fichier manque, la page Vidéos renvoie vers la page d'origine de la vidéo.

Le droit civil existe en deux formats : `<nom>.mp4`, vertical, pour un téléphone tenu droit, et `<nom>-pc.mp4`, 16:9, pour les autres écrans. Le second se fabrique à partir du premier avec `python3 outils/videos/pc.py`.

## Corriger une synthèse

Le contenu est dans `outils/sources/<page>/index.html`. Reconstruire avec `node outils/build.mjs <page>`, puis envoyer. Le détail est dans `outils/LISEZMOI.md`.

## Installer le site comme une application

Sur un Mac (macOS 14 ou plus récent), dans Safari : ouvrir le site, puis **Fichier → Ajouter au Dock**. Les cours se lisent ensuite sans connexion ; les vidéos et les commentaires demandent internet. L'application se met à jour seule après chaque publication.

## Commentaires

La page Commentaires affiche les *issues* de ce dépôt. Pour modérer : ouvrir l'onglet **Issues**, puis répondre, fermer, verrouiller ou supprimer.

Erreur repérée : Instagram [@krtl.erkan](https://www.instagram.com/krtl.erkan/).
