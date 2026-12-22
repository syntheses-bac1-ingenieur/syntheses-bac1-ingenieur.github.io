/* Commentaires : lecture des « issues » publiques du dépôt, écriture par une issue préremplie. */
(() => {
const DEPOT = 'syntheses-bac1-ingenieur/syntheses-bac1-ingenieur.github.io', API = 'https://api.github.com/repos/' + DEPOT, $ = (s, r = document) => r.querySelector(s);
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
  const { type, nom, m } = texte(), une = m.replace(/\s+/g, ' '), titre = '[' + nom + '] ' + type + ' : ' + (une.length > 70 ? une.slice(0, 67).replace(/\s\S*$/, '') + '…' : une);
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
const net = t => (t || '').replace(/<!--[\s\S]*?-->/g, '').replace(/!\[[^\]]*\]\([^)]*\)|<img[^>]*>/g, '[image]').replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim();
const lireTitre = t => { const m = /^\[([^\]]+)\]\s*(Erreur|Question|Idée)?\s*:?\s*([\s\S]*)$/.exec(t); return m ? { p: SLUG[m[1]] || '', nom: m[1], s: m[2] || '', t: m[3] } : { p: '', nom: '', s: '', t }; };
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
})();