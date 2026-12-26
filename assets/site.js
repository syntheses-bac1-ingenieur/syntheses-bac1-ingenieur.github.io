/* Script commun : thème, plan des chapitres, recherche, reprise de lecture, objets 3D. Aucune dépendance. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement, B = document.body, PAGE = B.dataset.synthese || '';
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const CALME = matchMedia('(prefers-reduced-motion:reduce)').matches, SOURIS = matchMedia('(hover:hover) and (pointer:fine)').matches;
const sansAccent = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/œ/g, 'oe');
const ech = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// au clavier, les changements d'état sont immédiats : aucune animation
addEventListener('keydown', e => { if (!e.ctrlKey && !e.metaKey && !e.altKey) H.dataset.clavier = ''; }, true);
addEventListener('pointerdown', () => { delete H.dataset.clavier; }, true);

$('.evite')?.addEventListener('click', e => { e.preventDefault(); const m = $('main'); m.tabIndex = -1; m.focus(); m.scrollIntoView(); });

/* ---------- Application installée (Dock du Mac, écran d'accueil) : les cours se lisent aussi sans connexion ---------- */
if (navigator.standalone || matchMedia('(display-mode:standalone)').matches) { navigator.serviceWorker?.register('/sw.js').catch(() => {}); navigator.storage?.persist?.().catch(() => {}); }

/* ---------- Progression commune à plusieurs appareils : seulement sur un appareil relié ---------- */
if (!window.SYNCHRO && lire('s-sync')?.code) { const s = document.createElement('script'); s.src = '/assets/synchro.js?v=d30cfbb9'; document.head.append(s); }

/* ---------- Thème ---------- */
const bt = $('.barre-theme'), bts = $$('.barre-theme,[data-theme-bascule]');
const majTheme = () => { const n = H.dataset.theme === 'nuit'; bt?.setAttribute('aria-pressed', n); bt?.setAttribute('aria-label', n ? 'Revenir à la lecture de jour' : 'Passer en lecture de nuit'); $$('[data-theme-bascule]').forEach(b => { b.textContent = n ? 'Lecture de jour' : 'Lecture de nuit'; }); };
bts.forEach(b => b.addEventListener('click', () => {
  const n = H.dataset.theme !== 'nuit'; if (n) H.dataset.theme = 'nuit'; else delete H.dataset.theme;
  try { localStorage.setItem('s-theme', n ? 'nuit' : 'jour'); } catch {}
  majTheme(); dispatchEvent(new Event('resize'));
}));
majTheme();

/* ---------- Plan des chapitres ---------- */
const plan = $('.plan'), rail = $('.rail'), page = $('.page');
if (plan && page) {
  const items = $$(':scope>li', plan).map(li => ({ li, a: $('a', li), vue: document.getElementById(li.dataset.vue), bouton: li.dataset.bouton, titre: $('a>span:nth-child(2)', li).textContent }));
  const defile = plan.dataset.mode === 'defile', FAIT = '.k-pager .k-done input,.mast input,.master input,[data-master],label.done input[type=checkbox]';
  const visible = e => e && e.offsetParent !== null;
  const tete = () => $$('.tete').find(visible);
  let courant = null; const TITRE = $('meta[property="og:title"]')?.content || document.title, h1 = $('[data-titre]');
  const mesurer = () => { const t = tete(), ri = $('.rail-in'); if (t) page.style.setProperty('--tete', t.offsetTop + t.offsetHeight + 'px'); if (ri) page.style.setProperty('--rail-h', ri.offsetHeight + 'px'); };
  const obs = new ResizeObserver(mesurer);
  const trouver = () => {
    if (defile) { const y = scrollY + Math.min(innerHeight * .35, 260); let c = items[0]; for (const i of items) if (i.vue && i.vue.getBoundingClientRect().top + scrollY <= y) c = i; return c; }
    if (items[0]?.bouton) return items.find(i => { const b = $(i.bouton); return b && (b.classList.contains('on') || b.getAttribute('aria-current')); }) || items[0];
    return items.find(i => visible(i.vue));
  };
  const estFait = i => { if (window.S_FAIT) return !!window.S_FAIT(i.li.dataset.vue || i.li.dataset.rang, i.li); const c = i.vue && $(FAIT, i.vue); return !!(c && c.checked); };
  const comptables = items.filter(i => i.li.dataset.compte !== '0');
  const nomDe = e => { const c = e.cloneNode(true); $$('.k,.k-n,.k-badge,.sn,.src,.pill', c).forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim().replace(/ ([:;?!»])/g, '\u00a0$1'); };
  // identifiants stables, pour les liens profonds de la recherche
  const TITRES = plan.dataset.titres, nommer = (i, racine) => { const v = i.li.dataset.vue || i.li.dataset.rang; $$('details.sec', racine).forEach((d, n) => { if (!d.id) d.id = 's-' + v + '-' + n; }); if (TITRES) $$(TITRES, racine).forEach((d, n) => { if (!d.id) d.id = 't-' + v + '-' + n; }); };
  const sections = i => {
    if (defile) { const e = plan.dataset.etapes; return e && i.vue ? $$(e, i.vue).filter(d => d.id).map(d => ({ d, t: nomDe($('h3,h4', d) || d) })) : []; }
    const racine = i.vue || $('main'); if (!racine) return [];
    const pan = $$('.k-panel,.panel', racine).find(visible) || racine;
    nommer(i, racine);
    const L = $$('details.sec', pan).map(d => ({ d, t: nomDe($('h3', d) || $('summary', d)) }));
    return L.length > 1 || !TITRES ? L : $$(TITRES, pan).map(d => ({ d, t: nomDe(d) }));
  };
  const peindre = () => {
    let n = 0; for (const i of items) { const f = estFait(i); i.li.classList.toggle('ok', f); if (f && comptables.includes(i)) n++; }
    const k = window.S_COMPTE?.(), T = k ? k.t : comptables.length; if (k) n = k.f; const v = T ? n / T : 0;
    $$('.avance i').forEach(e => e.style.setProperty('--v', v));
    $$('.avance-t').forEach(e => { e.textContent = n ? k?.texte || `${n} sur ${T} maîtrisé${n > 1 ? 's' : ''}` : e.dataset.vide || `${T} chapitres`; });
    const s = lire('s-prog', {}); s[PAGE] = { ...s[PAGE], f: n, t: T }; ecrire('s-prog', s);
  };
  const majSections = () => {
    $$('.sections', plan).forEach(x => x.remove()); if (!courant) return;
    const L = sections(courant); if (L.length < 2) return;
    const ol = document.createElement('ol'); ol.className = 'sections';
    ol.innerHTML = L.map(({ d, t }) => `<li><a href="#${d.id}" data-s="${d.id}">${ech(t)}</a></li>`).join(''); courant.li.append(ol);
  };
  // le chapitre ouvert et ses sections restent visibles dans le rail
  const ra = $('.rail-in'), bords = () => { ra.style.setProperty('--h', ra.scrollTop > 4 ? '2.25rem' : '0rem'); ra.style.setProperty('--b', ra.scrollHeight - ra.clientHeight - ra.scrollTop > 4 ? '2.25rem' : '0rem'); };
  const cadrer = () => { if (ra.scrollHeight > ra.clientHeight) { const h = courant.li.offsetTop, b = h + courant.li.offsetHeight; if (h < ra.scrollTop + 40 || b > ra.scrollTop + ra.clientHeight) ra.scrollTop = Math.max(0, Math.min(h - 60, b - ra.clientHeight + 40)); } bords(); };
  ra.addEventListener('scroll', bords, { passive: true });
  const maj = () => {
    const c = trouver(); if (!c) return;
    if (c !== courant) {
      courant = c; items.forEach(i => i === c ? i.a.setAttribute('aria-current', defile ? 'true' : 'page') : i.a.removeAttribute('aria-current'));
      const t = $('.barre-plan span'); if (t) t.textContent = c.titre; if (!defile) document.title = c === items[0] ? TITRE : c.titre + ' · ' + TITRE;
      const s = lire('s-prog', {}); s[PAGE] = { ...s[PAGE], d: Date.now(), c: c.titre, h: c.a.getAttribute('href') }; ecrire('s-prog', s);
      obs.disconnect(); const tt = tete(); if (tt) obs.observe(tt);
    }
    if (h1) h1.hidden = $$('main h1').some(h => h !== h1 && visible(h));
    majSections(); cadrer(); mesurer(); peindre();
  };
  let att = 0; const bientot = () => { cancelAnimationFrame(att); att = requestAnimationFrame(maj); };
  const mo = new MutationObserver(bientot);
  items.forEach(i => i.vue && !defile && mo.observe(i.vue, { attributes: true, attributeFilter: ['class', 'hidden', 'style'] }));
  $$('.k-panel,.panel').forEach(p => mo.observe(p, { attributes: true, attributeFilter: ['hidden'] }));
  if (items[0]?.bouton) mo.observe($('main'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  if (defile) { let tk = 0; addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(() => { tk = 0; const c = trouver(); if (c !== courant) maj(); }); }, { passive: true }); }
  document.addEventListener('change', () => setTimeout(peindre, 0));
  addEventListener('hashchange', bientot);
  // retour arrière jusqu'à l'adresse sans ancre : certaines pages restaient sur le chapitre
  if (!defile && !items[0]?.bouton) addEventListener('hashchange', () => { if (!location.hash && trouver() !== items[0]) { history.replaceState(null, '', items[0].a.getAttribute('href')); dispatchEvent(new HashChangeEvent('hashchange')); } });

  /* ouvrir une section : onglet, dépliant, défilement */
  const reveler = id => {
    const d = document.getElementById(id); if (!d) return false;
    const pan = d.closest('.k-panel,.panel'); if (pan && pan.hidden && pan.id) $(`[aria-controls="${pan.id}"]`)?.click();
    if (d.tagName === 'DETAILS') d.open = true; let p = d.parentElement?.closest('details'); while (p) { p.open = true; p = p.parentElement?.closest('details'); }
    requestAnimationFrame(() => { const y = d.getBoundingClientRect().top + scrollY - (H.style.getPropertyValue('--x') || 0) - (parseFloat(getComputedStyle(H).scrollPaddingTop) || 120); scrollTo({ top: y, behavior: CALME ? 'auto' : 'smooth' }); });
    return true;
  };
  plan.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.dataset.s) { fermer(); if (!defile) { e.preventDefault(); reveler(a.dataset.s); } return; }
    const i = items.find(x => x.a === a);
    if (i?.bouton) { e.preventDefault(); $(i.bouton)?.click(); scrollTo(0, 0); }
    fermer();
  });
  /* repère de section au défilement */
  let ts = 0; addEventListener('scroll', () => { if (ts) return; ts = setTimeout(() => { ts = 0; const L = $$('.sections a', plan); if (!L.length) return; let c = null; for (const a of L) { const d = document.getElementById(a.dataset.s); if (d && d.getBoundingClientRect().top < 220) c = a; } L.forEach(a => a === c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }, 90); }, { passive: true });

  /* feuille mobile */
  const bp = $('.barre-plan'); let ouvert = false;
  const ouvrir = () => { ouvert = true; rail.classList.add('ouvert'); bp.setAttribute('aria-expanded', 'true'); $('main').inert = true; H.style.overflow = 'hidden'; (courant?.a || $('a', plan))?.focus({ preventScroll: true }); };
  const fermer = () => { if (!ouvert) return; ouvert = false; rail.classList.remove('ouvert'); bp.setAttribute('aria-expanded', 'false'); $('main').inert = false; H.style.overflow = ''; };
  bp?.addEventListener('click', () => ouvert ? fermer() : ouvrir());
  rail.addEventListener('click', e => { if (e.target === rail || e.target.closest('.rail-ferme')) { fermer(); bp.focus({ preventScroll: true }); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && ouvert) { fermer(); bp.focus({ preventScroll: true }); } });
  matchMedia('(min-width:68rem)').addEventListener('change', fermer);

  const q = new URLSearchParams(location.search), sec = q.get('s'), rang = q.get('c');
  const depart = () => {
    if (rang !== null && items[+rang]?.bouton) $(items[+rang].bouton)?.click();
    maj();
    if (sec) setTimeout(() => { maj(); if (courant?.vue) nommer(courant, courant.vue); reveler(sec); }, 120);
    if (sec || rang) history.replaceState(null, '', location.pathname + location.hash);
  };
  depart(); addEventListener('load', bientot); addEventListener('resize', bientot);
}

/* ---------- Onglets : celui qu'on choisit revient au centre quand la barre déborde ---------- */
document.addEventListener('click', e => { const t = e.target.closest?.('.k-tabs [role=tab],.k-tabs button'), b = t?.parentElement; if (b && b.scrollWidth > b.clientWidth) b.scrollTo({ left: t.offsetLeft - (b.clientWidth - t.offsetWidth) / 2, behavior: CALME || 'clavier' in H.dataset ? 'auto' : 'smooth' }); });

/* ---------- Zones à défilement horizontal : fondu tant qu'il reste du contenu à droite ---------- */
// tableaux empilés : intitulé de colonne repris dans chaque cellule, y compris celles que la page crée ensuite
const etiqueter = () => { for (const c of $$('.stack :is(td,tbody th):not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; const t = c.closest('table').tHead?.rows[0]?.cells[i]; c.dataset.l = t && c.colSpan === 1 ? t.textContent.trim() : ''; if (!c.textContent.trim() && !$('input,select,button,img,svg', c)) c.classList.add('vide'); } };
// un champ sans étiquette prend pour nom la question qui l'entoure, sans la solution ni ce qui est caché
const CACHE = '[hidden],.sol,button,details>:not(summary)';
const vus = new WeakSet(); // chaque champ n'est examiné qu'une fois : la page change à chaque mouvement d'un curseur
const nommerChamps = () => { for (const c of $$('main :is(input,select,textarea):not([type=hidden],[aria-label],[aria-labelledby],[title])')) { if (vus.has(c)) continue; vus.add(c); if (c.labels?.length) continue; const z = c.closest('.it,.q,li,tr,.ex,p') || c.parentElement, k = z.cloneNode(true), K = $$(CACHE, k); $$(CACHE, z).forEach((x, i) => { if (!x.contains(c)) K[i].remove(); }); const t = k.textContent.replace(/\s+/g, ' ').trim(); c.setAttribute('aria-label', t ? 'Réponse : ' + t.slice(0, 160) : 'Réponse'); } };
if ($('main')) { const m = () => { etiqueter(); nommerChamps(); }; m(); new MutationObserver(m).observe($('main'), { childList: true, subtree: true }); }
const LARGES = '.tw,.scroll,.tbl,.tbl-d,.mxwrap,.k-defile,.k-tabs,.fx';
const fondu = e => { const d = e.scrollWidth - e.clientWidth; e.classList.toggle('suite', d - e.scrollLeft > 6);
  // sans rien de cliquable dedans, la zone doit pouvoir défiler au clavier
  if (d > 6 && !e.hasAttribute('tabindex') && !$('a,button,input,select,summary', e)) { e.tabIndex = 0; e.setAttribute('role', 'group'); e.setAttribute('aria-label', $('table', e) ? 'Tableau à faire défiler' : 'Contenu à faire défiler'); } };
let tf = 0; const fondus = () => { cancelAnimationFrame(tf); tf = requestAnimationFrame(() => $$(LARGES).forEach(e => e.offsetParent && fondu(e))); };
document.addEventListener('scroll', e => { if (e.target.matches?.(LARGES)) fondu(e.target); }, { capture: true, passive: true });
document.addEventListener('toggle', fondus, true); addEventListener('resize', fondus); addEventListener('load', fondus);
if ($('main')) new MutationObserver(fondus).observe($('main'), { attributes: true, attributeFilter: ['hidden'], subtree: true, childList: true });

/* ---------- Impression : lecture de jour, sections du cours ouvertes ; les solutions restent dans l'état choisi ---------- */
let imp = null;
addEventListener('beforeprint', () => { if (imp) return; imp = { n: H.dataset.theme, d: $$('main details.sec:not([open])').filter(d => d.offsetParent) }; delete H.dataset.theme; imp.d.forEach(d => { d.open = true; }); if (imp.n) dispatchEvent(new Event('resize')); });
addEventListener('afterprint', () => { if (!imp) return; const { n, d } = imp; imp = null; if (n) H.dataset.theme = n; d.forEach(x => { x.open = false; }); if (n) dispatchEvent(new Event('resize')); });

/* ---------- Recherche dans toutes les synthèses ---------- */
const btr = $('.barre-cherche');
if (btr) {
  if (!SOURIS) $('kbd', btr)?.remove(); else if (/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd', btr).textContent = '⌘ K';
  let dlg, champ, liste, index, sel = -1;
  const monter = () => {
    dlg = document.createElement('dialog'); dlg.className = 'palette'; dlg.setAttribute('aria-label', 'Rechercher');
    dlg.innerHTML = `<div class="palette-champ"><i class="ic" style="--i:var(--ic-loupe)"></i><input type="search" placeholder="Un chapitre, une notion, une vidéo" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="palette-res" aria-label="Rechercher dans toutes les synthèses" autocomplete="off" spellcheck="false" enterkeyhint="go"><button type="button" aria-label="Fermer"><i class="ic" style="--i:var(--ic-croix)"></i></button></div><ul class="palette-res" id="palette-res" role="listbox" aria-label="Résultats"></ul>`;
    B.append(dlg); champ = $('input', dlg); liste = $('ul', dlg);
    champ.addEventListener('input', chercher); $('button', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); if (e.target.closest('a')) dlg.close(); });
    dlg.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); dlg.close(); return; } const L = $$('li[role=option]', liste); if (!L.length) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + L.length) % L.length; L.forEach((l, k) => { l.classList.toggle('sel', k === sel); l.setAttribute('aria-selected', k === sel); }); champ.setAttribute('aria-activedescendant', L[sel].id); L[sel].scrollIntoView({ block: 'nearest' }); } if (e.key === 'Enter' && e.target === champ) { e.preventDefault(); $('a', L[Math.max(sel, 0)])?.click(); } });
  };
  const charger = async () => {
    try { const r = await fetch('/assets/index.json'); if (!r.ok) throw 0; index = (await r.json()).map(x => ({ t: x[0], o: x[1], u: x[2], n: sansAccent(x[0]), c: sansAccent(x[0] + ' ' + x[1]) })); chercher(); }
    catch { liste.innerHTML = '<li class="palette-vide">La recherche n’a pas pu se charger. Vérifie ta connexion, puis rouvre-la.</li>'; }
  };
  const surligne = (t, mots) => { const n = sansAccent(t); if (n.length !== t.length) return ech(t); let m = [...t].map(() => 0); mots.forEach(w => { let k = n.indexOf(w); if (k >= 0) for (let j = k; j < k + w.length; j++) m[j] = 1; }); let s = '', on = 0; [...t].forEach((c, k) => { if (m[k] && !on) { s += '<mark>'; on = 1; } if (!m[k] && on) { s += '</mark>'; on = 0; } s += ech(c); }); return s + (on ? '</mark>' : ''); };
  const chercher = () => {
    if (!index) return; sel = -1; champ.removeAttribute('aria-activedescendant'); champ.setAttribute('aria-expanded', 'false'); const q = sansAccent(champ.value.trim()), mots = q.split(/\s+/).filter(Boolean);
    if (!mots.length) { liste.innerHTML = '<li class="palette-vide">Tape un mot du cours : médiane, TVA, hypothèque, élasticité…</li>'; return; }
    const tous = index.filter(x => mots.every(w => x.c.includes(w))), R = []; for (const x of tous.length ? tous : index.filter(x => mots.some(w => w.length > 3 && x.c.includes(w)))) { let p = 0; if (x.n.startsWith(q)) p += 6; if (x.n.includes(q)) p += 4; p += mots.filter(w => x.n.includes(w)).length * 2; p -= x.n.length / 200; R.push([p, x]); }
    R.sort((a, b) => b[0] - a[0]); champ.setAttribute('aria-expanded', R.length > 0);
    liste.innerHTML = R.length ? R.slice(0, 40).map(([, x], k) => `<li role="option" id="palette-${k}" aria-selected="false"><a href="${x.u}" tabindex="-1">${surligne(x.t, mots)}<span>${ech(x.o)}</span></a></li>`).join('') : `<li class="palette-vide">Aucun résultat pour « ${ech(champ.value.trim())} ». Essaie un mot plus court.</li>`;
  };
  const ouvre = () => { if (!dlg) monter(); if (!index) charger(); if (!dlg.open) dlg.showModal(); champ.focus(); champ.select(); };
  btr.addEventListener('click', ouvre);
  addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ouvre(); } });
}

/* ---------- Objets 3D ----------
   Un seul moteur WebGL ; chaque scène reçoit une copie 2D. Affiche fixe tant que rien ne bouge. */
const actives = new Map(); let boucle = 0, avant = 0, moteur = null;
// sans carte graphique utilisable (ou contexte perdu), un rendu logiciel figerait la page : les affiches restent et s'animent en CSS
const couper = () => { moteur = Promise.resolve(null); document.documentElement.classList.add('sans-3d'); [...actives].forEach(([el, s]) => finir(el, s)); };
// SwiftShader (Chrome), llvmpipe (Linux), Basic Render (Windows) : certains navigateurs ne refusent pas d'eux-mêmes
const logiciel = gl => { let n = gl.getParameter(gl.RENDERER); const x = /webkit/i.test(n) && gl.getExtension('WEBGL_debug_renderer_info'); if (x) n = gl.getParameter(x.UNMASKED_RENDERER_WEBGL); return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n); };
const charger = () => {
  if (moteur) return moteur; const c = document.createElement('canvas'); let gl = null;
  try { gl = c.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true }); } catch {}
  if (!gl || logiciel(gl)) { couper(); return moteur; } c.addEventListener('webglcontextlost', couper);
  return moteur = import('/assets/objets.js?v=d30cfbb9').then(m => { m.brancher(c, gl); return m; }).catch(() => null);
};
const cible = async (el, on, tours = 0) => {
  if (CALME) return; let s = actives.get(el);
  if (!s) { if (!on) return; s = { el, a: 0, v: 0, t: 0, dx: 0, dy: 0, X: 0, Y: 0, tours: 0 }; actives.set(el, s); }
  if (tours && !s.v) s.t = 0;
  s.v = on ? 1 : 0; s.tours = tours; if (!on) s.X = s.Y = 0;
  // moteur, forme et matières d'abord : l'affiche reste en place pendant ce temps, la page ne se fige pas
  const nom = el.dataset.objet, m = s.nom === nom ? s.m : await charger(); if (m && s.nom !== nom) { const p = m.preparer(nom).then(() => 1, () => 0); if (s.nom && !m.pret(nom)) { s.nom = ''; s.a = 0; el.classList.remove('vif'); } if (!await p) return couper(); }
  if (actives.get(el) !== s) return; if (!m || (!s.v && !s.m)) { actives.delete(el); return; } // le curseur est déjà reparti
  if (!s.m) { s.m = m; s.c = document.createElement('canvas'); s.x = s.c.getContext('2d'); el.append(s.c); }
  // l'objet d'une même scène peut changer (plateau de l'accueil) : seul le dernier demandé compte
  if (s.nom !== nom && el.dataset.objet === nom) { s.nom = nom; s.duree = m.duree(nom); s.t = 0; }
  if (!boucle) { avant = performance.now(); boucle = requestAnimationFrame(image); }
};
const image = t => {
  const dt = Math.max(0, Math.min(.05, (t - avant) / 1000)); // la première image peut porter une date antérieure à l'appel
  avant = t; boucle = 0;
  for (const [el, s] of actives) {
    if (!el.isConnected) { finir(el, s); continue; }
    if (!s.nom) continue; const r = el.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height); if (!w || r.bottom < -80 || r.top > innerHeight + 80) { if (!s.v) finir(el, s); continue; }
    s.a += (s.v - s.a) * (1 - Math.exp(-dt * (s.v ? 5 : 7))); s.dx += (s.X - s.dx) * (1 - Math.exp(-dt * 5)); s.dy += (s.Y - s.dy) * (1 - Math.exp(-dt * 5)); s.t += dt;
    if (s.tours && s.t > s.duree * s.tours) s.v = 0;
    const d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), Hh = Math.round(h * d); if (s.c.width !== W || s.c.height !== Hh) { s.c.width = W; s.c.height = Hh; }
    const src = s.m.rendre(s.nom, w, h, d, (s.t / s.duree) % 1, s.a, s.dx, s.dy); s.x.clearRect(0, 0, W, Hh); s.x.drawImage(src, 0, 0, W, Hh); el.classList.add('vif');
    if (!s.v && s.a < .004 && Math.abs(s.dx) < .004) finir(el, s);
  }
  if (actives.size && !document.hidden) boucle = requestAnimationFrame(image);
};
const finir = (el, s) => { el.classList.remove('vif'); s.c?.remove(); actives.delete(el); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && actives.size && !boucle) { avant = performance.now(); boucle = requestAnimationFrame(image); } });
// au repos, prépare d'avance les objets que le curseur peut atteindre
const repos = f => 'requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300);
const chauffer = noms => repos(async () => { const m = await charger(), n = noms.shift(); if (!m || !n || !await m.preparer(n).then(() => 1, () => 0)) return; chauffer(noms); });
window.S_SCENE = { cible, charger, chauffer };
const armer = (r = document) => $$('.scene[data-objet]:not([data-arme])', r).forEach(el => {
  el.dataset.arme = ''; const zone = el.closest('[data-zone]') || el;
  if (SOURIS) {
    zone.addEventListener('pointerenter', () => cible(el, 1)); zone.addEventListener('pointerleave', () => cible(el, 0));
    zone.addEventListener('pointermove', e => { const s = actives.get(el); if (!s) return; const r = el.getBoundingClientRect(); s.X = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); s.Y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2)); });
    zone.addEventListener('focusin', () => cible(el, 1)); zone.addEventListener('focusout', () => cible(el, 0));
  } else if (zone === el) el.addEventListener('click', () => { const s = actives.get(el); cible(el, s && s.v ? 0 : 1, 2); });
});
armer(); window.S_SCENE.armer = armer;
if (!SOURIS && !CALME && $('[data-zone] .scene')) { const io = new IntersectionObserver(L => L.forEach(x => cible(x.target, x.isIntersecting ? 1 : 0)), { rootMargin: '-38% 0px -38% 0px' }); $$('[data-zone] .scene').forEach(e => io.observe(e)); }
const eco = navigator.connection?.saveData;
if (!CALME && !eco) { const go = () => { const e = $$('.tete.accueil .scene').find(x => x.offsetParent); if (e) setTimeout(() => cible(e, 1, 1), 500); else if (SOURIS && $('.scene')) charger(); }; addEventListener('load', () => 'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 900)); }
})();
