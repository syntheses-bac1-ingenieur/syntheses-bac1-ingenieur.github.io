import fs from 'node:fs';
const lire=f=>fs.readFileSync(new URL('../jeu/'+f,import.meta.url),'utf8');
export default {
  url:'/jeu/',fichier:'jeu',actif:'jeu',classe:'jeu-site',quoi:'Ce jeu peut',
  titre:'Jeu de révision · Synthèses Bac 1 IG',
  desc:'Jeu de révision pour les sept cours de bac 1 ingénieur de gestion : leçons actives, dossiers à résoudre étape par étape, exercices à rédiger, examens notés sur 20 et révision espacée.',
  // l'en-tête est redessiné à l'identique par outils/jeu/moteur.js
  html:({scene})=>`<main id="main"><div id="app"><div class="k-intro tete accueil">${scene('jeu')}<div class="k-wrap"><h1>Jeu de révision</h1><p class="k-lead">Tu es stagiaire dans un cabinet de conseil à Mons. Sept services, un par cours : leçons, dossiers à résoudre, exercices à rédiger et examens notés sur 20.</p></div></div><p class="attente">Ouverture du jeu…</p><noscript><p class="attente">Le jeu demande JavaScript. Les <a href="/">synthèses</a> se lisent sans.</p></noscript></div></main>
<div id="dit" class="sr" aria-live="polite"></div>`,
  css:lire('jeu.css'),js:lire('lib.js')+lire('moteur.js')
};
