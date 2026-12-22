import {MATIERES} from './donnees.mjs';
const DEPOT='syntheses-bac1-ingenieur/syntheses-bac1-ingenieur.github.io';
const PAGES=[...MATIERES.flatMap(m=>m.R.map(r=>[r.s,r.nom])),['videos','Vidéos'],['site','Le site']];
export default {
  url:'/commentaires/',fichier:'commentaires',actif:'commentaires',classe:'com-site',
  titre:'Commentaires · Synthèses Bac 1 IG',
  desc:'Signale une erreur, pose une question ou propose une idée sur les synthèses de bac 1 ingénieur de gestion. Les messages et les réponses sont publics.',
  html:({scene,IG})=>`<main id="main">
<div class="k-intro tete accueil">${scene('commentaires')}<div class="k-wrap"><h1>Commentaires</h1><p class="k-lead">Une erreur dans une synthèse, une question sur un chapitre, une idée pour le site : écris-la ici. Tout le monde peut lire les messages et les réponses.</p></div></div>
<div class="com">
<section class="ecrire" id="ecrire" aria-labelledby="t-ecrire"><h2 id="t-ecrire">Écrire un commentaire</h2>
<form id="f" novalidate>
<div class="ch"><label for="page">Synthèse concernée</label><select id="page" name="page">${PAGES.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div>
<fieldset class="ch type"><legend>Sujet</legend>${[['Erreur','Une erreur'],['Question','Une question'],['Idée','Une idée']].map(([v,t],i)=>`<label><input type="radio" name="type" value="${v}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</fieldset>
<div class="ch"><label for="msg">Message</label><textarea id="msg" name="msg" rows="6" maxlength="3000" required aria-describedby="aide-msg err-msg" placeholder="Chapitre 3, exercice 4 : la variance obtenue devrait être…"></textarea><p class="aide" id="aide-msg">Précise le chapitre et ce que ton cours indique. N’écris rien de personnel : le message est public.</p><p class="faute" id="err-msg" role="alert" hidden></p></div>
<button class="btn" type="submit"><i class="ic" style="--i:var(--ic-github)"></i>Publier avec GitHub</button>
<p class="aide">GitHub s’ouvre avec le message déjà rempli : connecte-toi (compte gratuit), puis valide. Il est signé de ton pseudo GitHub.</p>
<button class="btn sec" type="button" id="insta"><i class="ic" style="--i:var(--ic-instagram)"></i>Envoyer sur Instagram</button>
<p class="aide" id="aide-insta">Sans compte GitHub : le message est copié et le profil ${IG} s’ouvre, il ne reste qu’à le coller. Il reste privé.</p>
<p class="etat-f" role="status" aria-live="polite"></p>
</form></section>
<section class="fil" aria-labelledby="t-fil"><div class="fil-t"><h2 id="t-fil">Messages <span id="nb"></span></h2><div class="tri"><label for="tri">Afficher</label><select id="tri"><option value="">Toutes les synthèses</option>${PAGES.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div></div>
<div id="liste" aria-busy="true"><div class="sq"><i></i><i></i><i></i></div><div class="sq"><i></i><i></i><i></i></div></div>
<noscript><p>La liste des messages demande JavaScript. Tu peux aussi les lire sur <a href="https://github.com/${DEPOT}/issues">GitHub</a>.</p></noscript>
</section>
</div>
</main>
<script type="application/json" id="pages">${JSON.stringify(PAGES)}</script>`,
  css:`
.com{display:grid;gap:3.5rem;padding:1rem var(--bord) 0}
.com h2{font-size:1.5rem;font-stretch:112%;letter-spacing:-.02em}
.ecrire form{display:grid;gap:1.35rem;margin-top:1.35rem}
.ch{display:grid;gap:.45rem;margin:0;padding:0;border:0;min-width:0}.ch>label,.ch>legend,.tri label{padding:0;font-size:.9375rem;font-weight:620}
.type{display:flex;flex-wrap:wrap;gap:.45rem}.type legend{margin-bottom:.45rem}.type label{position:relative;cursor:pointer}.type input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.type span{display:grid;place-items:center;min-height:2.75rem;padding:.35rem 1rem;border:1px solid var(--filet-2);border-radius:var(--r-s);font-size:.9688rem;font-weight:560;transition:background-color .14s ease,border-color .14s ease,color .14s ease,transform .14s var(--sortie)}.type label:active span{transform:scale(.97)}.type input:checked+span{background:var(--encre);border-color:var(--encre);color:var(--papier)}.type input:focus-visible+span{outline:2px solid var(--vert);outline-offset:3px}
@media(hover:hover) and (pointer:fine){.type label:hover input:not(:checked)+span{border-color:var(--encre)}}
.ecrire textarea{min-height:10rem;resize:vertical;line-height:1.5}.ecrire textarea[aria-invalid=true]{border-color:var(--rouge)}
.aide{font-size:.9062rem;line-height:1.5;color:var(--encre-2);max-width:34rem}.faute{font-size:.9375rem;font-weight:600;color:var(--rouge)}
.ecrire .btn{justify-self:start}.ecrire .btn+.aide{margin-top:-.85rem}.etat-f{font-weight:600;color:var(--ok)}.etat-f:empty{display:none}
.fil{min-width:0}
.fil-t{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--encre)}
.fil-t #nb{margin-left:.35rem;color:var(--encre-3);font-size:1rem;font-weight:500;font-stretch:100%;font-variant-numeric:tabular-nums}
.tri{display:flex;align-items:center;gap:.6rem}.tri select{width:auto!important;min-width:13rem}
.m{padding:1.5rem 0 1.6rem;border-bottom:1px solid var(--filet)}
.m header{display:flex;flex-wrap:wrap;gap:.2rem .9rem;align-items:baseline;font-size:.9062rem;color:var(--encre-2)}.m header b{color:var(--encre)}.m .s{font-weight:620;color:var(--encre)}.m .s.erreur{color:var(--rouge)}.m .s.idée{color:var(--laiton-2)}.m .s.question{color:var(--bleu)}.m .clos{color:var(--ok);font-weight:620}
.m .corps{margin-top:.55rem;max-width:var(--mesure);white-space:pre-line;overflow-wrap:anywhere}
.m .rep{margin:1.1rem 0 0;padding:1rem 1.15rem 1.1rem;border-radius:var(--r);background:var(--papier-2)}.m .rep+.rep{margin-top:.5rem}.m .rep .corps{margin-top:.25rem}
.m .voir{display:inline-flex;align-items:center;min-height:2.75rem;margin-top:.35rem;font-size:.9375rem;font-weight:600}
.rien{padding:2rem 0 0;max-width:32rem}.rien b{display:block;font-size:1.1875rem;font-stretch:108%;margin-bottom:.35rem}.rien p{color:var(--encre-2)}.rien .btn{margin-top:1.1rem}
.sq{display:grid;gap:.7rem;padding:1.6rem 0;border-bottom:1px solid var(--filet)}.sq i{height:.85rem;width:34%;border-radius:3px;background:var(--papier-3)}.sq i+i{width:92%}.sq i+i+i{width:71%}
@media(min-width:68rem){.com{grid-template-columns:minmax(0,1fr) minmax(0,27rem);gap:clamp(3rem,6vw,6rem);align-items:start}.fil{order:-1}.ecrire{position:sticky;top:calc(var(--barre) + 1.5rem)}
.com-site .tete.accueil{min-height:20rem;padding-bottom:6rem}.com-site .tete.accueil .scene{width:25rem;bottom:-.5rem;right:calc(var(--bord) + 1rem)}.com-site .tete.accueil .k-wrap{padding-right:30rem}}
@media(max-width:39.99rem){.ecrire .btn{width:100%}.tri{width:100%}.tri select{flex:1}}
@media(prefers-reduced-motion:no-preference){.sq i{animation:sq 1.1s ease-in-out infinite alternate}.m{animation:m .32s calc(var(--i,0)*45ms) var(--sortie) both}}
@keyframes sq{to{opacity:.45}}
@keyframes m{from{opacity:0;transform:translateY(8px)}}
@media print{.ecrire,.tri{display:none!important}}`,
  js:`/* Commentaires : lecture des « issues » publiques du dépôt, écriture par une issue préremplie. */
(() => {
const DEPOT = '${DEPOT}', API = 'https://api.github.com/repos/' + DEPOT, $ = (s, r = document) => r.querySelector(s);
const PAGES = JSON.parse($('#pages').textContent), NOM = Object.fromEntries(PAGES), SLUG = Object.fromEntries(PAGES.map(([a, b]) => [b, a]));
const f = $('#f'), page = $('#page'), msg = $('#msg'), faute = $('#err-msg'), etat = $('.etat-f'), liste = $('#liste'), tri = $('#tri');
const q = new URLSearchParams(location.search).get('page'); if (q && NOM[q]) { page.value = q; tri.value = q; }

/* ---------- écrire ---------- */
try { msg.value = sessionStorage.getItem('s-com') || ''; } catch {}
msg.addEventListener('input', () => { try { sessionStorage.setItem('s-com', msg.value); } catch {} if (!faute.hidden) verifier(); etat.textContent = ''; });
const verifier = () => { const n = msg.value.trim().length, t = !n ? 'Écris ton message avant de l’envoyer.' : n < 10 ? 'Précise un peu : dix caractères au minimum.' : ''; faute.textContent = t; faute.hidden = !t; msg.setAttribute('aria-invalid', !!t); return !t; };
const texte = () => ({ type: f.type.value, nom: NOM[page.value], m: msg.value.trim() });
f.addEventListener('submit', e => {
  e.preventDefault(); if (!verifier()) return msg.focus();
  const { type, nom, m } = texte(), une = m.replace(/\\s+/g, ' '), titre = '[' + nom + '] ' + type + ' : ' + (une.length > 70 ? une.slice(0, 67).replace(/\\s\\S*$/, '') + '…' : une);
  open('https://github.com/' + DEPOT + '/issues/new?' + new URLSearchParams({ title: titre, body: m }), '_blank', 'noopener');
  etat.textContent = 'GitHub est ouvert dans un nouvel onglet. Valide le message là-bas pour qu’il apparaisse ici.';
});
$('#insta').addEventListener('click', async () => {
  if (!verifier()) return msg.focus(); const { type, nom, m } = texte(), t = '[' + nom + '] ' + type + ' : ' + m;
  let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { msg.select(); try { ok = document.execCommand('copy'); } catch {} }
  etat.textContent = ok ? 'Message copié. Colle-le dans la conversation Instagram.' : 'La copie est bloquée par le navigateur : sélectionne ton message et copie-le avant d’ouvrir Instagram.';
  if (ok) open('https://www.instagram.com/krtl.erkan/', '_blank', 'noopener');
});

/* ---------- lire ---------- */
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const rel = d => { const s = (new Date(d) - Date.now()) / 1000, r = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' }); for (const [u, n] of [['year', 31536e3], ['month', 2628e3], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]]) if (Math.abs(s) >= n) return r.format(Math.round(s / n), u); return 'à l’instant'; };
// le texte vient de tiers : affiché tel quel, jamais interprété comme du HTML
const net = t => (t || '').replace(/<!--[\\s\\S]*?-->/g, '').replace(/!\\[[^\\]]*\\]\\([^)]*\\)|<img[^>]*>/g, '[image]').replace(/\\r/g, '').replace(/\\n{3,}/g, '\\n\\n').trim();
const lireTitre = t => { const m = /^\\[([^\\]]+)\\]\\s*(Erreur|Question|Idée)?\\s*:?\\s*([\\s\\S]*)$/.exec(t); return m ? { p: SLUG[m[1]] || '', nom: m[1], s: m[2] || '', t: m[3] } : { p: '', nom: '', s: '', t }; };
const auteur = x => (['OWNER', 'MEMBER', 'COLLABORATOR'].includes(x.author_association) ? 'Auteur du site' : x.user?.login || 'Compte supprimé');
const bouton = (t, u) => { const a = el('a', 'btn sec', t); a.href = u; a.target = '_blank'; a.rel = 'noopener'; return a; };
let D = null;
const rien = (t, p, ...b) => { const d = el('div', 'rien'); d.append(el('b', '', t), el('p', '', p), ...b); liste.replaceChildren(d); };
const afficher = () => {
  if (!D) return; const L = D.filter(x => !tri.value || x.h.p === tri.value); $('#nb').textContent = L.length || '';
  if (!L.length) { const a = el('a', 'btn sec', 'Écrire le premier message'); a.href = '#ecrire'; a.addEventListener('click', e => { e.preventDefault(); if (tri.value) page.value = tri.value; msg.focus(); }); return rien(tri.value ? 'Aucun message pour « ' + NOM[tri.value] + ' »' : 'Aucun message pour l’instant', 'Les erreurs signalées et les questions posées apparaîtront ici, avec leurs réponses.', a); }
  liste.replaceChildren(...L.map((x, i) => {
    const a = el('article', 'm'); a.style.setProperty('--i', Math.min(i, 8)); const h = el('header');
    if (x.h.s) h.append(el('span', 's ' + x.h.s.toLowerCase(), x.h.s)); if (x.h.nom) h.append(el('b', '', x.h.nom)); h.append(el('span', '', auteur(x))); const t = el('time', '', rel(x.created_at)); t.dateTime = x.created_at; h.append(t); if (x.state === 'closed') h.append(el('span', 'clos', 'Résolu'));
    a.append(h, el('p', 'corps', net(x.body) || x.h.t));
    for (const c of x.R) { const r = el('div', 'rep'), hr = el('header'); hr.append(el('b', '', auteur(c)), el('time', '', rel(c.created_at))); r.append(hr, el('p', 'corps', net(c.body))); a.append(r); }
    const v = el('a', 'voir', 'Répondre sur GitHub'); v.href = x.html_url; v.target = '_blank'; v.rel = 'noopener'; a.append(v); return a;
  }));
};
const charger = async () => {
  liste.setAttribute('aria-busy', 'true');
  try {
    let c = null; try { c = JSON.parse(sessionStorage.getItem('s-fil')); } catch {}
    if (!c || Date.now() - c.d > 12e4) {
      const j = async u => { const r = await fetch(API + u, { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw Object.assign(new Error('http'), { code: r.status }); return r.json(); };
      const [I, C] = await Promise.all([j('/issues?state=all&per_page=100&sort=created&direction=desc'), j('/issues/comments?per_page=100&sort=created&direction=desc')]);
      const g = x => ({ user: { login: x.user?.login }, author_association: x.author_association, created_at: x.created_at, body: x.body });
      c = { d: Date.now(), L: I.filter(x => !x.pull_request).map(x => ({ ...g(x), title: x.title, state: x.state, html_url: x.html_url, R: C.filter(k => k.issue_url === x.url).map(g).reverse() })) };
      try { sessionStorage.setItem('s-fil', JSON.stringify(c)); } catch {}
    }
    D = c.L.map(x => ({ ...x, h: lireTitre(x.title) })); afficher();
  } catch (e) {
    const b = el('button', 'btn', 'Réessayer'); b.type = 'button'; b.addEventListener('click', charger); b.style.marginRight = '.5rem';
    rien('Les messages n’ont pas pu se charger', [403, 429].includes(e.code) ? 'GitHub limite le nombre de lectures par heure. Réessaie dans quelques minutes, ou lis-les directement sur GitHub.' : 'Vérifie ta connexion, puis réessaie.', b, bouton('Lire sur GitHub', 'https://github.com/' + DEPOT + '/issues'));
  }
  liste.setAttribute('aria-busy', 'false');
};
tri.addEventListener('change', afficher); charger();
})();`
};
