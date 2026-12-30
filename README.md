# Synthèses de bac 1, ingénieur de gestion

Site : <https://syntheses-bac1-ingenieur.github.io/>

Douze synthèses interactives (comptabilité, mathématiques, microéconomie, statistique, droit civil, anglais, néerlandais), un jeu de révision, une page de vidéos et une page de commentaires. Site statique, servi par GitHub Pages : chaque envoi sur `main` le met à jour en une à trois minutes.

## Remplacer une vidéo

Ouvrir le sous-dossier voulu de `videos/`, puis **Add file → Upload files**, déposer un fichier `.mp4` du même nom (25 Mo au plus par cette voie) et valider avec **Commit changes**. Si un fichier manque, la page Vidéos renvoie vers la page d'origine de la vidéo.

Le droit civil et l'anglais existent en deux formats : `<nom>.mp4`, vertical, pour un téléphone tenu droit, et `<nom>-pc.mp4`, 16:9, pour les autres écrans. Après chaque remplacement, lancer le script de la matière en nommant la vidéo : `python3 outils/videos/habillage.py 51` (droit : refait les deux formats, la voix et la musique à partir d'une vidéo dans l'ancienne mise en page) ou `python3 outils/videos/anglais.py futur` (anglais : fabrique le format 16:9), puis `node outils/build.mjs`.

GitHub limite le site publié à 1 Go. Les vidéos en occupent presque tout : vérifier la taille de `videos/` avant d'en ajouter.

## Corriger une synthèse

Le contenu est dans `outils/sources/<page>/index.html`. Après chaque correction :

1. reconstruire le site : `node outils/build.mjs` ;
2. si une section a été ajoutée, supprimée, déplacée ou renommée, refaire l'index de recherche, sinon la recherche ouvre la mauvaise section : `python3 -m http.server 8765` dans un premier terminal, `node outils/recherche.mjs` dans un second ;
3. contrôler : `node outils/essais/site.mjs` ;
4. envoyer sur `main`.

Les étapes 2 et 3 demandent Playwright (`npm install -g playwright`, puis `npx playwright install chromium`). Le détail est dans `outils/LISEZMOI.md`.

## Corriger le jeu

Les textes et les questions sont dans `jeu/cours/<cours>.js` (leçons et dossiers) et `jeu/banque/<cours>.js` (QCM et exercices à rédiger). Après chaque correction : `node outils/build.mjs`, puis `node outils/essais/jeu-contenu.cjs`, qui vérifie que les réponses sont possibles et les écritures équilibrées. Ne pas changer l'ordre des questions ni des chapitres : la progression des visiteurs s'y réfère.

## Installer le site comme une application

Sur un Mac (macOS 14 ou plus récent), dans Safari : ouvrir le site, puis **Fichier → Ajouter au Dock**. Les cours se lisent ensuite sans connexion ; les vidéos et les commentaires demandent internet. L'application se met à jour seule après chaque publication.

## Commentaires

La page Commentaires affiche les *issues* de ce dépôt. Pour modérer, ouvrir l'onglet **Issues**, puis le message :

- **Comment** : répondre ;
- **Close issue** : le message reste sur le site avec la mention « Résolu » ;
- **Close as not planned** (flèche à côté de *Close issue*) : le message quitte le site, mais reste lisible sur GitHub ;
- **Delete issue** : le message est effacé partout, sans retour possible.

Pour recevoir un courriel à chaque message : bouton **Watch** du dépôt, puis **Custom**, puis **Issues**.

Chaque message, réponse, fermeture ou suppression remet le site en ligne tout seul ; la page est à jour trois minutes plus tard en général, parfois après un quart d'heure (GitHub garde ses copies dix minutes).

Erreur repérée : Instagram [@krtl.erkan](https://www.instagram.com/krtl.erkan/).
