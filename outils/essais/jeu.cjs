// Joue le jeu comme un étudiant : node outils/essais/jeu.cjs droit [part de bonnes réponses 0..1] [largeur] [jour|nuit] [chapitres 1,2,3]
// Sans argument : reprise d'une séance après un rechargement, sauvegarde abîmée ou refusée. Demande Playwright.
const http = require('http'), fs = require('fs'), path = require('path'), { execSync } = require('child_process'), assert = require('assert');
let pw; try { pw = require('playwright'); } catch { pw = require(execSync('npm root -g').toString().trim() + '/playwright'); } const { chromium } = pw;
const R = path.join(__dirname, '../..'), [, , C, PB = '.7', W = '390', TH = '', CHS = ''] = process.argv, SH = process.env.SHOTS;
const MT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const EXPOSE = ';window.__T={inst,get P(){return P},LANCE,NOTE,cases,chap,LISTE,banq,gen}}';

const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0];
  if (u.endsWith('/')) u += 'index.html';
  const f = path.join(R, u);
  if (!f.startsWith(R) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(f);
  /* le moteur est dans un bloc : on expose ses fonctions pour le test seulement */
  if (u === '/assets/jeu.js') { const t = String(b).trimEnd(); b = t.slice(0, -1) + EXPOSE; }
  r.writeHead(200, { 'content-type': MT[path.extname(f)] || 'text/plain' });
  r.end(b);
});

async function reprise(b, U) {
  const p = await b.newPage({ viewport: { width: 390, height: 800 } }), err = [], CLE = 'cabinet-bac1';
  p.on('pageerror', e => err.push(e.message));
  await p.goto(U); await p.waitForSelector('.liste');
  await p.evaluate(() => __T.LANCE.examen('n4')); await p.waitForSelector('.act');
  for (let i = 0; i < 3; i++) await p.click('[data-a=passe]');
  const q = await p.innerText('#q'); await p.reload(); await p.waitForSelector('#q');
  assert.equal(await p.innerText('#q'), q, 'même question après rechargement');
  assert.equal(await p.evaluate(() => __T.P.run.i), 3);
  assert.equal(await p.isVisible('.barre'), false, 'la séance occupe tout l\'écran');
  await p.click('[data-a=quitte]'); await p.waitForSelector('.chp'); assert.equal(await p.isVisible('.barre'), true);
  // une question retirée du contenu, puis des sauvegardes illisibles : la page s'ouvre quand même
  const invalide = await p.evaluate(c => { const d = JSON.parse(localStorage[c]); d.run.it[3][1] = 'n4.b9999'; return JSON.stringify(d); }, CLE);
  for (const v of [invalide, '{abîmé', '{"v":1}', 'null']) {
    await p.evaluate(([c, v]) => { localStorage[c] = v; location.hash = 'seance'; addEventListener('pagehide', () => { localStorage[c] = v; }); }, [CLE, v]); await p.reload(); await p.waitForSelector('.liste');
    assert.equal(await p.evaluate(() => __T.P.run), null, 'séance invalide abandonnée');
  }
  await p.addInitScript(() => { Storage.prototype.setItem = () => { throw Error('refus'); }; });
  await p.evaluate(() => { location.hash = ''; }); await p.reload(); await p.evaluate(() => __T.LANCE.examen('n4')); await p.waitForSelector('.act');
  await p.evaluate(() => { location.hash = ''; }); await p.waitForSelector('.liste');
  assert.match(await p.innerText('#garde'), /refuse/); assert.deepEqual(err, []);
  console.log('reprise et sauvegarde : tout est conforme');
}

async function main() {
  await new Promise(k => srv.listen(0, k));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +W, height: W < 600 ? 800 : 900 } });
  p.setDefaultTimeout(5000);
  const err = [];
  p.on('pageerror', e => err.push('page: ' + e.message));
  p.on('console', m => m.type() === 'error' && err.push('console: ' + m.text()));
  const U = 'http://localhost:' + srv.address().port + '/jeu/';
  if (!C) { await reprise(b, U); await b.close(); srv.close(); return; }
  if (TH) await p.addInitScript(t => localStorage.setItem('s-theme', t), TH);
  await p.goto(U); await p.waitForSelector('.liste');
  let ns = 0, nq = 0;
  const vus = {};
  const shot = async n => { if (SH) await p.screenshot({ path: `${SH}/${C}-${W}${TH}-${String(++ns).padStart(2, '0')}-${n}.png` }); };
  const une = async (k, n) => { if (!vus[k]) { vus[k] = 1; await shot(n); } };
  const larg = async w => { const d = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (d > 1) err.push(`débordement de ${d}px : ${w}`); };

  /* clic direct dans la page : bien plus rapide que le clic simulé, et refuse un bouton absent ou désactivé */
  const clic = sel => p.evaluate(x => { const e = document.querySelector(x); if (!e || e.disabled) throw Error('bouton absent ou désactivé : ' + x); e.click(); }, sel);
  await shot('accueil'); await larg('accueil');
  await p.evaluate(c => { location.hash = c; }, C);
  await p.waitForSelector('.chp'); await shot('cours'); await larg('cours');

  const lire = () => p.evaluate(() => {
    const r = __T.P.run;
    if (!r) return { fin: 1 };
    if (r.fin) return { fin: 1, no: r.no };
    const [ty, id, g] = r.it[r.i], s = r.an[r.i] || {};
    if (ty === 'c') return { ty, id };
    const q = __T.inst(id, g);
    let sok = null;
    if (q.k === 'S') for (let v = q.min; v <= q.max + 1e-9 && sok === null; v = +(v + q.step).toFixed(6)) if (q.ok(v)) sok = v;
    let sko = null; if (q.k === 'S') for (let v = q.min; v <= q.max + 1e-9 && sko === null; v = +(v + q.step).toFixed(6)) if (!q.ok(v)) sko = v;
    return { ty, id, i: r.i, k: q.k, q: JSON.parse(JSON.stringify(q)), d: s.d, t: s.t || 0, out: s.out || [], cs: q.k === 'G' ? __T.cases(q) : null, v: s.v, sok, sko };
  });

  async function repond(e, juste) {
    const q = e.q;
    if (e.k === 'Q') { const l = q.ord.filter(i => !e.out.includes(i)); await clic(`[data-a=o][data-i="${juste ? q.a : l.find(i => i !== q.a) ?? q.a}"]`); }
    if (e.k === 'M') for (let i = 0; i < q.o.length; i++) {
      const veut = juste ? !!q.o[i][2] : i === Math.max(0, q.o.findIndex(o => !o[2])), est = await p.getAttribute(`[data-a=m][data-i="${i}"]`, 'aria-pressed');
      if ((est === 'true') !== veut) await clic(`[data-a=m][data-i="${i}"]`);
    }
    if (e.k === 'K') for (let i = 0; i < q.it.length; i++) await clic(`[data-a=k][data-i="${i}"][data-k="${juste ? q.it[i][2] : +q.it.every(x => x[2] === 0)}"]`);
    if (e.k === 'O') {
      while (await p.$('[data-a="o-"]')) await clic('[data-a="o-"]');
      const l = q.o.map((_, i) => i); if (!juste) l.reverse();
      for (const i of l) await clic(`[data-a="o+"][data-i="${i}"]`);
    }
    if (e.k === 'N') await p.fill('#rep', juste ? String(q.a).replace('.', ',') : String(q.a + 1234.5));
    if (e.k === 'T') await p.fill('#rep', juste ? q.a[0] : 'zzz');
    if (e.k === 'J') {
      const l = juste ? q.r : q.r.map(r => [r[0], r[2], r[1]]);
      for (let i = 3; i < l.length && !e.t; i++) await clic('[data-a="j+"]');
      for (let i = 0; i < l.length; i++) {
        await p.selectOption(`select[data-j="${i}"]`, l[i][0]);
        for (const c of [1, 2]) await p.fill(`input[data-j="${i}"][data-c="${c}"]`, l[i][c] ? String(l[i][c]).replace('.', ',') : '');
      }
    }
    if (e.k === 'G') for (let i = 0; i < e.cs.length; i++) await p.fill(`[data-g="${i}"]`, String(juste ? e.cs[i] : e.cs[i] + 7));
    if (e.k === 'S') await p.evaluate(v => { const r = document.querySelector('#rng'); r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); }, juste ? e.sok : e.sko);
  }

  async function seance(k, h, i) {
    await p.evaluate(([k, h, i]) => __T.LANCE[k](h, i), [k, h, i]);
    await p.waitForSelector('.act');
    for (let garde = 0; garde < 500; garde++) {
      const e = await lire();
      if (e.fin) { await larg(k + ' bilan ' + h); return e; }
      if (e.ty === 'c') { await une('carte', 'carte'); await larg('carte ' + e.id); await clic('.act .p'); continue; }
      if (e.d) { await une('fb' + e.k, 'fb-' + e.k); await larg(e.id); await clic('.act .p'); continue; }
      nq++;
      const juste = Math.random() < +PB;
      await une(e.k, 'q-' + e.k);
      if (e.k === 'R') {
        if (!e.v) { await p.fill('#rep', 'Ma réponse <b>test</b>'); await clic('[data-a=voir]'); await une('R-corr', 'R-corrige'); await larg('R ' + e.id); }
        if (e.q.g) { if (juste) for (const x of await p.$$('[data-r]')) await x.check(); await clic('[data-a=rfin]'); }
        else await clic(`[data-a=r][data-p="${juste ? 1 : 0}"]`);
        continue;
      }
      if (e.k === 'F') { await clic('[data-a=voir]'); await clic(`[data-a=r][data-p="${juste ? 1 : 0}"]`); continue; }
      await repond(e, juste);
      await clic('[data-a=verif]');
      const s = await p.evaluate(i => __T.P.run?.an[i], e.i);
      if (+PB === 1 && s && s.p !== 1) err.push(`bonne réponse refusée : ${e.id} ${e.k} ${JSON.stringify(s)}`);
      if (+PB === 0 && s && s.p === 1) err.push(`mauvaise réponse acceptée : ${e.id} ${e.k} ${JSON.stringify(e.q).slice(0, 200)}`);
    }
    err.push('séance sans fin ' + k + h);
  }

  /* VUE="e1.n4.q0,e2.c0.1" SHOTS=dossier : photographie des questions précises, avant et après réponse */
  if (process.env.VUE) {
    for (const id of process.env.VUE.split(',')) {
      const [h, m] = id.split('.'), carte = /^n\d+$/.test(m) && id.split('.').length === 2;
      await p.evaluate(([id, h, m, carte]) => { const P = __T.P, k = m[0] === 'c' ? 'cas' : m[0] === 'e' ? 'redac' : m[0] === 'b' ? 'entr' : 'lecon'; P.run = { k, h, n: +m.slice(1), i: 0, an: [], seul: 1, t0: Date.now(), it: carte ? [['c', id, 0, +m.slice(1)]] : [['q', id, 7, +m.slice(1)]] }; location.hash = ''; location.hash = 'seance'; }, [id, h, m, carte]);
      await p.waitForSelector('.act'); await p.waitForTimeout(60); await larg(id); await shot(id);
      if (carte) continue;
      const e = await lire();
      if (e.k === 'R' || e.k === 'F') await clic('[data-a=voir]'); else { await repond(e, PB !== '0'); await clic('[data-a=verif]'); }
      await p.waitForTimeout(60); await larg(id);
      if (SH) await p.screenshot({ fullPage: true, path: `${SH}/${C}-${W}${TH}-${String(++ns).padStart(2, '0')}-${id}-rep.png` });
    }
    console.log(err.length ? err.join('\n') : 'aucune erreur'); await b.close(); srv.close(); return;
  }

  const tous = await p.evaluate(c => COURS[c].ch.map(h => ({ id: h.id, c: h.cas.length, e: (BANQUE[c]?.[h.id]?.ex || []).length, x: __T.gen(h.id).length })), C);
  const ch = CHS ? CHS.split(',').map(i => tous[i - 1]).filter(Boolean) : tous;
  for (const h of ch) {
    await seance('lecon', h.id); if (h === ch[0]) await shot('bilan-lecon');
    for (let i = 0; i < h.c; i++) { await seance('cas', h.id, i); if (h === ch[0] && !i) await shot('bilan-cas'); }
    for (let i = 0; i < Math.min(h.e, 3); i++) await seance('redac', h.id, i);
    if (h.x > 2) await seance('entr', h.id);
    const e = await seance('examen', h.id); if (h === ch[0]) await shot('bilan-examen');
    if (+PB === 1 && e.no !== 20) err.push('examen parfait noté ' + e.no + ' ' + h.id);
  }
  if (!CHS || CHS.split(',').includes('1')) await seance('blanc', C); await shot('bilan-blanc');
  await p.evaluate(() => { for (const r of Object.values(__T.P.r)) r[1] = 0; });
  await seance('revision', C);
  await clic('[data-a=quitte]'); await p.waitForSelector('.chp'); await shot('cours-fin');
  await p.evaluate(() => { location.hash = ''; }); await p.waitForSelector('.liste'); await shot('accueil-fin');
  const P = await p.evaluate(() => JSON.parse(localStorage.getItem('cabinet-bac1')));
  console.log(C, 'questions jouées', nq, '| types', Object.keys(vus).filter(k => k.length === 1).join(''), '| examens', JSON.stringify(P.x), '| révision', Object.keys(P.r).length);
  console.log(err.length ? [...new Set(err)].slice(0, 15).join('\n') : 'aucune erreur');
  await b.close(); srv.close(); process.exitCode = err.length ? 1 : 0;
}
main().catch(e => { console.error(e); process.exit(1); });
