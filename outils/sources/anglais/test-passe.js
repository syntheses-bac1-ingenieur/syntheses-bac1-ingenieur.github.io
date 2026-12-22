/* Onglet Temps : test en ligne (format Moodle), autonome */
(function () {
var T = {
"story": {
"title": "A. Texte à trous : conjuguer au temps du passé qui convient",
"intro": "Past simple, past continuous, past perfect (simple ou continu), used to / would, be / get used to. Les formes contractées sont acceptées.",
"text": "Last year, Sarah [1] (start) a new job in London. On her first morning, while she [2] (walk) to the office, her phone [3] (ring). It was her boss: the meeting [4] (already / begin)! By the time she [5] (arrive), her colleagues [6] (wait) for twenty minutes. Sarah was embarrassed: it was the first time she [7] (be) late. When she was a student, she [8] (live) in a small village, and every morning she [9] (cycle) to school. Life in London was very different, but she soon [10] (get) used to it. Now she is used to [11] (take) the underground. Yesterday, when I [12] (see) her, she [13] (look) tired because she [14] (work) all night.",
"gaps": [
[
[
"started"
],
"Moment fini (last year) → past simple."
],
[
[
"was walking"
],
"Action longue en cours, interrompue (while) → past continuous."
],
[
[
"rang"
],
"Action courte qui interrompt → past simple ; ring – rang – rung."
],
[
[
"had already begun"
],
"Antérieur à son arrivée → past perfect ; begin – began – begun."
],
[
[
"arrived"
],
"by the time + past simple ; c’est l’autre verbe qui est au past perfect."
],
[
[
"had been waiting"
],
"Durée (for twenty minutes) jusqu’à un moment passé → past perfect continuous."
],
[
[
"had been",
"had ever been"
],
"It was the first time + past perfect."
],
[
[
"lived",
"used to live"
],
"État passé (live) → past simple ou used to, jamais would."
],
[
[
"cycled",
"used to cycle",
"would cycle"
],
"Habitude passée (every morning) → past simple, used to ou would."
],
[
[
"got"
],
"get used to = s’habituer, au past simple (soon)."
],
[
[
"taking"
],
"be used to + -ing."
],
[
[
"saw"
],
"Moment fini (yesterday) → past simple ; see – saw – seen."
],
[
[
"looked"
],
"look (avoir l’air) est statif → past simple, pas continu."
],
[
[
"had been working"
],
"Activité qui a duré (all night) avant un moment passé, avec une trace (tired) → past perfect continuous."
]
]
},
"fix": {
"title": "B. Chaque phrase contient une erreur : écrire la phrase correcte",
"items": [
[
"I have seen her last Monday.",
[
"I saw her last Monday."
],
"Moment fini → past simple."
],
[
"While I cooked, the phone rang.",
[
"While I was cooking, the phone rang."
],
"Action longue interrompue → past continuous."
],
[
"When we arrived, the film already started.",
[
"When we arrived, the film had already started."
],
"Antérieur à notre arrivée → past perfect."
],
[
"Did you used to live here?",
[
"Did you use to live here?"
],
"Après did : use sans d."
],
[
"We would have a big garden when I was young.",
[
"We used to have a big garden when I was young.",
"We had a big garden when I was young."
],
"État (have = posséder) → used to, jamais would."
],
[
"She was knowing the answer.",
[
"She knew the answer."
],
"know est statif : pas de forme continue."
],
[
"I am not used to get up early.",
[
"I am not used to getting up early."
],
"be used to + -ing."
]
]
},
"conj": {
"title": "C. Conjuguer le verbe au temps du passé qui convient",
"items": [
[
"It was the first time I ___ (see) the sea.",
[
"had seen",
"had ever seen"
],
"It was the first time + past perfect."
],
[
"At 9 pm yesterday, we ___ (watch) a film.",
[
"were watching"
],
"En cours à un moment précis du passé → past continuous."
],
[
"Her clothes were covered in paint because she ___ (paint) all morning.",
[
"had been painting"
],
"Trace d’une activité qui a duré → past perfect continuous."
],
[
"By the time the police came, the thief ___ (escape).",
[
"had escaped",
"had already escaped"
],
"Antérieur (by the time) → past perfect."
],
[
"Tom ___ (break) his leg last winter.",
[
"broke"
],
"Moment fini → past simple ; break – broke – broken."
],
[
"When I was a child, I ___ (play) football every Saturday.",
[
"played",
"used to play",
"would play"
],
"Habitude passée → past simple, used to ou would."
]
]
},
"mcq": {
"title": "D. Choisir la bonne réponse",
"items": [
[
"I ___ to Paris in 2019.",
[
"went",
"have gone",
"had gone",
"was going"
],
0,
[
"Moment fini (in 2019) → past simple.",
"Present perfect impossible avec une date passée.",
"Aucun autre moment passé de référence.",
"Pas une action en cours."
]
],
[
"While she ___, the lights went out.",
[
"read",
"was reading",
"had read",
"reads"
],
1,
[
"Action complète : n’exprime pas l’action en cours.",
"Action longue interrompue → past continuous.",
"Lecture finie avant la coupure : sens faux.",
"Présent : temps faux."
]
],
[
"There ___ a cinema in my street, but it closed down.",
[
"would be",
"used to be",
"was being",
"had been being"
],
1,
[
"would ne s’emploie pas pour un état.",
"État passé fini → used to.",
"be ne se met pas au continu ici.",
"Forme impossible."
]
],
[
"He was exhausted because he ___ for hours.",
[
"drove",
"has driven",
"had been driving",
"was drive"
],
2,
[
"N’exprime pas la durée avant un moment passé.",
"Present perfect impossible avec un repère passé.",
"Durée + trace (exhausted) → past perfect continuous.",
"Forme incorrecte."
]
],
[
"It took her weeks to ___ used to the noise.",
[
"be",
"get",
"use",
"being"
],
1,
[
"be used to = être habitué (état).",
"get used to = s’habituer (processus).",
"use to n’existe qu’après did.",
"Forme impossible après to."
]
],
[
"Before he became a teacher, he ___ in a bank for ten years.",
[
"had worked",
"has worked",
"was working",
"works"
],
0,
[
"Antérieur à un moment passé (before he became) → past perfect.",
"Present perfect impossible.",
"Pas une action en cours à un moment précis.",
"Présent : temps faux."
]
]
]
},
"key": {
"title": "E. Compléter la deuxième phrase avec le mot donné (2 à 5 mots)",
"items": [
[
"I started working there two years before the company closed.",
"been",
"When the company closed, I ___ there for two years.",
[
"had been working"
],
"Durée jusqu’à un moment passé → had been + -ing."
],
[
"Chess was my hobby when I was a child, but I stopped playing.",
"used",
"I ___ chess when I was a child.",
[
"used to play"
],
"Habitude passée finie → used to + base."
],
[
"I had never seen snow before that day.",
"first",
"It was the ___ snow.",
[
"first time I had seen"
],
"It was the first time + past perfect."
],
[
"Living alone is still difficult for me.",
"used",
"I am not ___ alone.",
[
"used to living"
],
"be (not) used to + -ing."
],
[
"Every Friday, our teacher told us a story.",
"would",
"Every Friday, our teacher ___ us a story.",
[
"would tell"
],
"Habitude passée (action répétée) → would + base."
]
]
}
};
function base(s) {
  s = (" " + String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?,;:"“”]/g, " ") + " ");
  s = s.replace(/won't/g, "will not").replace(/can't/g, "cannot").replace(/n't/g, " not").replace(/'m /g, " am ").replace(/'re /g, " are ").replace(/'ve /g, " have ").replace(/'ll /g, " will ");
  return s;
}
function variants(s) {
  var b = base(s), out = [];
  [" is ", " has "].forEach(function (x) { [" had ", " would "].forEach(function (y) { out.push(b.replace(/'s /g, x).replace(/'d /g, y).replace(/\s+/g, " ").trim()); }); });
  return out;
}
function ok(input, answers) {
  var v = variants(input), P = /^(i|you|he|she|it|we|they|tom) /;
  v = v.concat(v.map(function (x) { return x.replace(P, ""); }));
  return answers.some(function (a) { var n = variants(a)[0]; return v.indexOf(n) >= 0; });
}
var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
var root = typeof document !== "undefined" ? document.getElementById("testpasse") : null;
if (typeof module !== "undefined") module.exports = { T: T, ok: ok };
if (!root) return;
var h = '<h3 id="testpasse-h" style="margin-top:32px">Partie 4 · Test spécial passé</h3><p>Même format que le test en ligne, uniquement sur les temps du passé (Unit 3). Répondre, puis cliquer sur « Corriger ». <span class="pill b-en">Entraînement</span></p>';
var S = T.story, n = 0;
h += '<div class="ex"><h4>' + S.title + '</h4><p class="muted">' + S.intro + '</p><p style="line-height:2.4">' + S.text.replace(/\[(\d+)\] \(([^)]*)\)/g, function (m, i, v) {
  return '<b>' + i + '</b> <input type="text" data-t="s' + (i - 1) + '" aria-label="Trou ' + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:9.5em;min-height:38px;padding:4px 8px"> (' + v + ')';
}) + '</p><div data-f="s"></div></div>';
var inp = function (id, w) { return '<input type="text" data-t="' + id + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:' + (w || '100%') + '">'; };
h += '<div class="ex"><h4>' + T.fix.title + '</h4>' + T.fix.items.map(function (it, i) { return '<div style="margin:14px 0"><b>' + (i + 1) + '.</b> <i>' + esc(it[0]) + '</i><div class="row">' + inp("f" + i) + '</div><div data-fb="f' + i + '"></div></div>'; }).join("") + '</div>';
h += '<div class="ex"><h4>' + T.conj.title + '</h4>' + T.conj.items.map(function (it, i) { return '<div style="margin:14px 0"><b>' + (i + 1) + '.</b> ' + esc(it[0]) + '<div class="row">' + inp("c" + i, "16em") + '</div><div data-fb="c' + i + '"></div></div>'; }).join("") + '</div>';
T.mcq.items.forEach(function (it) { var p = melanger(it[1]); [it[1], it[2], it[3]] = [p.map(j => it[1][j]), p.indexOf(it[2]), p.map(j => it[3][j])]; });
h += '<div class="ex"><h4>' + T.mcq.title + '</h4>' + T.mcq.items.map(function (it, i) { return '<div style="margin:14px 0"><b>' + (i + 1) + '.</b> ' + esc(it[0]) + '<div class="row">' + it[1].map(function (o, j) { return '<label style="display:flex;gap:6px;align-items:center;min-height:40px;margin-right:12px"><input type="radio" name="m' + i + '" value="' + j + '"> ' + "abcd"[j] + '. ' + esc(o) + '</label>'; }).join("") + '</div><div data-fb="m' + i + '"></div></div>'; }).join("") + '</div>';
h += '<div class="ex"><h4>' + T.key.title + '</h4>' + T.key.items.map(function (it, i) { return '<div style="margin:14px 0"><b>' + (i + 1) + '.</b> ' + esc(it[0]) + '<br><b>' + it[1] + '</b><br>' + esc(it[2]).replace("___", "<span class=\"muted\">…</span>") + '<div class="row">' + inp("k" + i, "16em") + '</div><div data-fb="k' + i + '"></div></div>'; }).join("") + '</div>';
var total = S.gaps.length + T.fix.items.length + T.conj.items.length + T.mcq.items.length + T.key.items.length;
var best = null; try { best = localStorage.getItem("en-passe-best"); } catch (e) {}
h += '<div class="row"><button class="btn fill" id="testpassego">Corriger</button><button class="btn" id="testpassereset">Recommencer</button><span class="score" id="testpassesc">' + (best != null ? "Meilleur score : " + best + " / " + total : "") + '</span></div>';
root.innerHTML = h;
var val = function (id) { var e = root.querySelector('[data-t="' + id + '"]'); return e ? e.value : ""; };
var mark = function (ok_, a, why) { return (ok_ ? '<span class="good">✓ Juste</span>' : '<span class="bad">✗ Réponse attendue :</span> <b>' + esc(a) + '</b>') + ' <span class="why">— ' + why + '</span>'; };
document.getElementById("testpassego").addEventListener("click", function () {
  var sc = 0, fb = [];
  S.gaps.forEach(function (g, i) { var r = ok(val("s" + i), g[0]); sc += r; var e = root.querySelector('[data-t="s' + i + '"]'); e.style.borderColor = r ? "var(--k-ok,#1d7a46)" : "var(--k-bad,#b42318)"; fb.push('<li>' + mark(r, g[0].join(" / "), g[1]) + '</li>'); });
  root.querySelector('[data-f="s"]').innerHTML = '<ol class="tight">' + fb.join("") + '</ol>';
  [["f", T.fix.items, 1, 2], ["c", T.conj.items, 1, 2], ["k", T.key.items, 3, 4]].forEach(function (z) {
    z[1].forEach(function (it, i) { var r = ok(val(z[0] + i), it[z[2]]); sc += r; root.querySelector('[data-fb="' + z[0] + i + '"]').innerHTML = mark(r, it[z[2]].join(" / "), it[z[3]]); });
  });
  T.mcq.items.forEach(function (it, i) {
    var c = root.querySelector('input[name="m' + i + '"]:checked'), j = c ? +c.value : -1, r = j === it[2]; sc += r;
    root.querySelector('[data-fb="m' + i + '"]').innerHTML = (r ? '<span class="good">✓ Juste</span>' : '<span class="bad">✗ Réponse : ' + "abcd"[it[2]] + '. ' + esc(it[1][it[2]]) + '</span>') + '<ul class="tight">' + it[3].map(function (t, k) { return '<li><b class="' + (k === it[2] ? "good" : "bad") + '">' + "abcd"[k] + '</b> ' + t + '</li>'; }).join("") + '</ul>';
  });
  if (best == null || sc > +best) { best = sc; try { localStorage.setItem("en-passe-best", sc); } catch (e) {} }
  document.getElementById("testpassesc").textContent = "Score : " + sc + " / " + total + " (meilleur : " + best + ")";
});
document.getElementById("testpassereset").addEventListener("click", function () { root.querySelectorAll("input[type=text]").forEach(function (e) { e.value = ""; e.style.borderColor = ""; }); root.querySelectorAll("input[type=radio]").forEach(function (e) { e.checked = false; }); root.querySelectorAll("[data-fb],[data-f]").forEach(function (e) { e.innerHTML = ""; }); });
})();
