/* Onglet Temps : test en ligne (format Moodle), autonome */
(function () {
var T = {
"story": {
"title": "A. Texte à trous : conjuguer au futur (will, shall, be going to) ou au présent",
"intro": "Écrire la forme complète (avec le sujet si le trou le demande). Les formes contractées sont acceptées.",
"text": "Tomorrow is Emma’s birthday. Her friends planned everything last week: they [1] (organise) a surprise party. “Who’s bringing the cake?” asks Tom. “Don’t worry, I [2] (bake) it!” says Lucy, who decides on the spot. The sky is very dark: it [3] (rain) soon. “[4] (I / call) the restaurant to book a table?” asks Ben. “Yes, please! And when Emma [5] (arrive), we [6] (shout) Surprise!” Ben is sure it [7] (be) a great evening. Lucy has checked her bank account and made her decision: she [8] (not / buy) an expensive present. “I promise I [9] (not / tell) Emma anything,” says Tom. “If she [10] (ask) me, I [11] (say) nothing!” Look out, Ben! You [12] (drop) the plates!",
"gaps": [
[
[
"are going to organise",
"are going to organize"
],
"Plan déjà décidé (planned last week) → be going to."
],
[
[
"will bake"
],
"Décision prise en parlant (decides on the spot) → will."
],
[
[
"is going to rain"
],
"Preuve visible (the sky is very dark) → be going to."
],
[
[
"Shall I call"
],
"Offre en question avec I → Shall I…?"
],
[
[
"arrives"
],
"Après when (idée de futur) → présent, jamais will."
],
[
[
"will shout",
"are going to shout"
],
"Résultat dans le futur : will (ou going to, car c’est prévu)."
],
[
[
"will be"
],
"Prédiction sans preuve, avec is sure → will."
],
[
[
"is not going to buy"
],
"Décision déjà prise (made her decision) → be going to."
],
[
[
"will not tell"
],
"Promesse (I promise) → will ; won’t = will not."
],
[
[
"asks"
],
"Après if → présent."
],
[
[
"will say"
],
"1er conditionnel : if + présent, will + base."
],
[
[
"are going to drop"
],
"Preuve visible (Look out!) → be going to."
]
]
},
"fix": {
"title": "B. Chaque phrase contient une erreur : écrire la phrase correcte",
"items": [
[
"I will to call you tomorrow.",
[
"I will call you tomorrow."
],
"will + base verbale, sans to."
],
[
"Will I open the window for you?",
[
"Shall I open the window for you?"
],
"Offre en question avec I → Shall I…?"
],
[
"Call me when you will get home.",
[
"Call me when you get home."
],
"Après when → présent."
],
[
"Look at that car! It will crash!",
[
"Look at that car! It is going to crash!"
],
"Preuve visible → be going to."
],
[
"I’m going to studying tonight.",
[
"I am going to study tonight."
],
"going to + base verbale, jamais -ing."
],
[
"If it will rain, we will stay at home.",
[
"If it rains, we will stay at home."
],
"Après if → présent."
]
]
},
"conj": {
"title": "C. Conjuguer le verbe au futur qui convient",
"items": [
[
"Watch out! You ___ (fall)!",
[
"are going to fall"
],
"Preuve visible (danger sous les yeux) → be going to."
],
[
"“I’m cold.” “Wait, I ___ (close) the window.”",
[
"will close"
],
"Décision prise en parlant → will."
],
[
"I think Spain ___ (win) the match tomorrow.",
[
"will win"
],
"Prédiction sans preuve avec I think → will."
],
[
"We have bought the tickets: we ___ (visit) London in May.",
[
"are going to visit"
],
"Décision déjà prise (billets achetés) → be going to."
],
[
"___ (we / go) to the cinema tonight? I’m bored.",
[
"Shall we go"
],
"Suggestion en question avec we → Shall we…?"
],
[
"As soon as I ___ (finish) my homework, I’ll call you.",
[
"finish"
],
"Après as soon as → présent."
]
]
},
"mcq": {
"title": "D. Choisir la bonne réponse",
"items": [
[
"“We’ve run out of milk.” “Really? I ___ buy some.”",
[
"’ll",
"am going to",
"buy",
"shall to"
],
0,
[
"Décision prise en parlant → will (I’ll).",
"going to = décision prise avant ; ici on l’apprend à l’instant.",
"Présent : n’exprime pas une décision future.",
"Forme impossible : shall + base, sans to."
]
],
[
"She has made up her mind: she ___ apply for the job.",
[
"will",
"is going to",
"shall",
"applies"
],
1,
[
"will = décision prise sur le moment ; ici elle est déjà prise.",
"Décision déjà prise → be going to.",
"shall : seulement en question avec I / we.",
"Présent simple : pas une intention."
]
],
[
"___ I help you with your homework?",
[
"Will",
"Shall",
"Am",
"Do"
],
1,
[
"Pas will pour une offre avec I.",
"Offre → Shall I…?",
"Forme impossible.",
"Do I help…? = habitude, sens faux."
]
],
[
"I promise I ___ be late again.",
[
"won’t",
"am not going to",
"don’t",
"not"
],
0,
[
"Promesse → will (won’t).",
"going to = intention ; une promesse se fait avec will.",
"Présent : pas un engagement futur.",
"Forme incomplète."
]
],
[
"If you study hard, you ___ the exam.",
[
"pass",
"will pass",
"are passing",
"passed"
],
1,
[
"Il faut le futur dans la proposition principale.",
"1er conditionnel : if + présent, will + base.",
"Present continuous : hors sujet ici.",
"Prétérit : 2e conditionnel, sens différent."
]
],
[
"Look at him! He ___ fall off his bike!",
[
"will",
"is going to",
"shall",
"falls"
],
1,
[
"will = prédiction sans preuve.",
"Preuve visible → be going to.",
"shall : en question avec I / we seulement.",
"Présent : sens faux."
]
]
]
},
"key": {
"title": "E. Compléter la deuxième phrase avec le mot donné (2 à 5 mots)",
"items": [
[
"My plan is to learn Spanish next year.",
"going",
"I ___ Spanish next year.",
[
"am going to learn"
],
"Intention déjà décidée → be going to + base."
],
[
"Do you want me to carry your bag?",
"shall",
"___ your bag?",
[
"Shall I carry"
],
"Offre → Shall I + base ?"
],
[
"I’m sure she will pass the exam.",
"think",
"I ___ pass the exam.",
[
"think she will"
],
"Prédiction sans preuve : I think + will."
],
[
"Don’t worry, I won’t tell anyone. That’s a promise.",
"promise",
"I ___ anyone.",
[
"promise I will not tell",
"promise not to tell"
],
"Promesse → will (won’t = will not)."
],
[
"Those clouds are very dark.",
"going",
"It ___ rain.",
[
"is going to"
],
"Preuve visible → be going to."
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
var root = typeof document !== "undefined" ? document.getElementById("testfutur") : null;
if (typeof module !== "undefined") module.exports = { T: T, ok: ok };
if (!root) return;
var h = '<h3 id="testfutur-h" style="margin-top:32px">Partie 3 · Test spécial futur (will, shall, be going to)</h3><p>Même format que le test en ligne, uniquement sur le futur au programme. Répondre, puis cliquer sur « Corriger ». <span class="pill b-en">Entraînement</span></p>';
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
var best = null; try { best = localStorage.getItem("en-futur-best"); } catch (e) {}
h += '<div class="row"><button class="btn fill" id="testfuturgo">Corriger</button><button class="btn" id="testfuturreset">Recommencer</button><span class="score" id="testfutursc">' + (best != null ? "Meilleur score : " + best + " / " + total : "") + '</span></div>';
root.innerHTML = h;
var val = function (id) { var e = root.querySelector('[data-t="' + id + '"]'); return e ? e.value : ""; };
var mark = function (ok_, a, why) { return (ok_ ? '<span class="good">✓ Juste</span>' : '<span class="bad">✗ Réponse attendue :</span> <b>' + esc(a) + '</b>') + ' <span class="why">— ' + why + '</span>'; };
document.getElementById("testfuturgo").addEventListener("click", function () {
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
  if (best == null || sc > +best) { best = sc; try { localStorage.setItem("en-futur-best", sc); } catch (e) {} }
  document.getElementById("testfutursc").textContent = "Score : " + sc + " / " + total + " (meilleur : " + best + ")";
});
document.getElementById("testfuturreset").addEventListener("click", function () { root.querySelectorAll("input[type=text]").forEach(function (e) { e.value = ""; e.style.borderColor = ""; }); root.querySelectorAll("input[type=radio]").forEach(function (e) { e.checked = false; }); root.querySelectorAll("[data-fb],[data-f]").forEach(function (e) { e.innerHTML = ""; }); });
})();
