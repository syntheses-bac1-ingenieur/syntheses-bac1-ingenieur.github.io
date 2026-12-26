export default {
  url:'/progression/',fichier:'progression',actif:'progression',classe:'prog-site',sansAvert:true,
  titre:'Ma progression sur tous mes appareils · Synthèses Bac 1 IG',
  desc:'Retrouve ta progression, tes réponses et tes résultats sur ton téléphone et ton ordinateur, avec un simple code. Sans compte ni adresse e-mail.',
  html:({scene})=>`<main id="main">
<div class="k-intro tete accueil">${scene('commentaires')}<div class="k-wrap"><h1>Ma progression</h1><p class="k-lead">Commence sur ton téléphone, continue sur ton ordinateur. Chapitres cochés, réponses, graphiques, résultats et jeu te suivent, sans compte ni adresse e-mail.</p></div></div>
<div class="prog">
<noscript><p>Cette page demande JavaScript.</p></noscript>
<section id="libre" hidden aria-labelledby="t-un"><div class="choix-p">
<div><h2 id="t-un">Premier appareil</h2><p>Commence par celui où ta progression est la plus avancée. Tu reçois un code personnel.</p><button class="btn" type="button" id="creer">Créer mon code</button></div>
<div><h2>J’ai déjà un code</h2><form id="f" novalidate><label for="code">Code de l’autre appareil</label><input id="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" aria-describedby="err"><p class="faute" id="err" role="alert" hidden></p><button class="btn" type="submit">Relier cet appareil</button></form><p class="aide">Ce qui est déjà sur cet appareil est conservé et ajouté au reste.</p></div>
</div></section>
<section id="relie" hidden aria-labelledby="t-relie"><h2 id="t-relie">Cet appareil est relié</h2><p id="etat" role="status"></p>
<p class="etiq">Ton code</p><p class="code" id="montre"></p>
<div class="rang"><button class="btn" type="button" id="partager">Envoyer le lien à mon autre appareil</button><button class="btn sec" type="button" id="copier">Copier le code</button><button class="btn sec" type="button" id="maintenant">Synchroniser maintenant</button></div>
<ol><li>Sur l’autre appareil, ouvre le lien ou tape ce code sur cette même page.</li><li>C’est tout : la suite se fait seule, à l’ouverture d’une page et toutes les vingt secondes pendant que tu travailles.</li></ol>
<p><b>Garde ce code comme un mot de passe.</b> Quiconque le possède peut lire et modifier ta progression. Note-le aussi ailleurs : sans lui ni appareil relié, la copie en ligne est irrécupérable.</p>
<div class="rang fin"><button class="btn sec" type="button" id="dissocier">Dissocier cet appareil</button><button class="btn sec" type="button" id="effacer">Supprimer la copie en ligne</button></div></section>
<p class="faute" id="souci" role="alert" hidden></p>
<section class="savoir" aria-labelledby="t-savoir"><h2 id="t-savoir">Bon à savoir</h2><ul>
<li>Sans code, rien ne quitte ton appareil : ta progression reste dans le navigateur.</li>
<li>Avec un code, elle est chiffrée sur ton appareil avant l’envoi, puis conservée chez Google (Firebase). Ni Google ni l’auteur du site ne peuvent la lire. Comme pour tout site, Google voit l’adresse IP qui se connecte.</li>
<li>Safari et l’application installée sur un Mac ont chacun leur mémoire : relie-les séparément, avec le même code.</li>
<li>Évite d’écrire la même réponse sur deux appareils en même temps. Si cela arrive, les deux textes sont gardés, l’un sous l’autre.</li></ul></section>
</div></main>`,
  css:`
.prog{display:grid;gap:3rem;padding:1rem var(--bord) 0;max-width:calc(62rem + 2*var(--bord))}
.prog h2{font-size:1.5rem;font-stretch:112%;letter-spacing:-.02em}.prog h2+*{margin-top:.6rem}
.choix-p{display:grid;gap:2.75rem}.choix-p>div{padding-top:1.35rem;border-top:1px solid var(--encre)}
.choix-p p+.btn{margin-top:1.1rem}.prog form{display:grid;gap:.5rem;justify-items:start}.prog form label,.etiq{font-size:.9375rem;font-weight:620}
.prog input{width:100%;max-width:23rem;min-height:3rem;font-variant-numeric:tabular-nums;letter-spacing:.04em;text-transform:uppercase}.prog form .btn{margin-top:.5rem}
.aide{margin-top:.9rem;font-size:.9062rem;color:var(--encre-2)}.faute{font-weight:600;color:var(--rouge)}
.etiq{margin-top:1.75rem}.code{font-size:clamp(1.0625rem,.55rem + 2.4vw,1.875rem);font-weight:640;font-stretch:112%;font-variant-numeric:tabular-nums;letter-spacing:.02em;white-space:nowrap;-webkit-user-select:all;user-select:all}
.rang{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.1rem}#relie ol{margin-top:1.6rem;padding-left:1.3rem}#relie li+li,.savoir li+li{margin-top:.4rem}#relie ol+p{margin-top:1.2rem;max-width:var(--mesure)}.rang.fin{margin-top:2rem}
.savoir ul{padding-left:1.2rem;max-width:var(--mesure);color:var(--encre-2)}
@media(min-width:52rem){.choix-p{grid-template-columns:1fr 1fr;gap:3.5rem}}
@media(max-width:39.99rem){.prog .btn{width:100%}}`,
  js:`/* Page « Ma progression » : crée, saisit ou supprime le code ; tout le reste est dans synchro.js. */
(() => {
const $ = s => document.querySelector(s), S = window.SYNCHRO, souci = $('#souci'), err = $('#err'), champ = $('#code');
const pan = t => { souci.textContent = t || ''; souci.hidden = !t; };
const ETATS = { plein: 'Ta progression est trop lourde pour être envoyée. Elle reste intacte sur cet appareil.', memoire: 'Ce navigateur n’a plus de place pour recevoir la suite. Rien n’a été perdu.', erreur: 'Le serveur ne répond pas. Un nouvel essai aura lieu tout seul.', attente: 'Pas de connexion. Ta progression partira dès le retour d’internet.' };
const peindre = () => {
  const c = S.code(), e = S.etat(); $('#libre').hidden = !!c; $('#relie').hidden = !c; if (!c) return;
  $('#montre').textContent = c; $('#etat').textContent = e?.etat === 'ok' ? 'Dernière synchronisation : ' + new Date(e.t).toLocaleString('fr-BE', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) + '.' : ETATS[e?.etat] || 'Synchronisation en cours…';
};
const occupe = async (b, f) => { b.disabled = true; pan(); try { await f(); } catch { pan(navigator.onLine ? 'Le serveur ne répond pas. Réessaie dans quelques minutes : rien n’a changé sur cet appareil.' : 'Pas de connexion internet. Rien n’a changé sur cet appareil.'); } b.disabled = false; peindre(); };
$('#creer').onclick = e => occupe(e.currentTarget, S.creer);
const faux = t => { err.textContent = t || ''; err.hidden = !t; champ.setAttribute('aria-invalid', !!t); if (t) champ.focus(); };
$('#f').onsubmit = e => { e.preventDefault(); const c = S.propre(champ.value); if (!c) return faux('Un code compte vingt lettres et chiffres. Vérifie qu’il n’en manque pas.'); faux(); occupe($('#f .btn'), async () => { if (await S.relier(c)) location.replace('/progression/'); else faux('Ce code n’existe pas, ou sa copie en ligne a été supprimée.'); }); };
const copier = async (t, b) => { const n = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copié'; setTimeout(() => { b.textContent = n; }, 1800); } catch { pan('La copie est refusée par le navigateur : recopie le code à la main.'); } };
$('#copier').onclick = e => copier(S.code(), e.currentTarget);
$('#partager').onclick = async e => { const b = e.currentTarget, url = location.origin + '/progression/#' + S.code(); if (!navigator.share) return copier(url, b); try { await navigator.share({ title: 'Ma progression', url }); } catch (x) { if (x.name !== 'AbortError') copier(url, b); } };
$('#maintenant').onclick = e => occupe(e.currentTarget, S.synchroniser);
$('#dissocier').onclick = () => { if (confirm('Dissocier cet appareil ? Ta progression y reste, mais ne suivra plus celle des autres. Garde ton code pour le relier plus tard.')) occupe($('#dissocier'), () => S.dissocier()); };
$('#effacer').onclick = () => { if (confirm('Supprimer la copie en ligne ? Le code ne fonctionnera plus et tous tes appareils seront dissociés. Chacun garde la progression qu’il contient.')) occupe($('#effacer'), () => S.dissocier(true)); };
// lien reçu de l'autre appareil : le code est prérempli, jamais accepté sans un clic (un lien piégé enverrait ta progression à un inconnu)
const recu = () => { const c = S.propre(decodeURIComponent(location.hash.slice(1))); if (!c) return; history.replaceState(null, '', location.pathname); if (S.code() === S.montrer(c)) return; if (S.code()) return pan('Cet appareil est déjà relié à un autre code. Dissocie-le d’abord si tu veux en changer.'); champ.value = S.montrer(c); champ.scrollIntoView({ block: 'center' }); champ.focus({ preventScroll: true }); };
addEventListener('synchro', peindre); addEventListener('hashchange', recu); peindre(); recu();
})();`
};
