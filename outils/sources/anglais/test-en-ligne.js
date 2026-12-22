/* Onglet Temps : test en ligne (format Moodle), autonome */
(function () {
var T = {
 story: {
  title: "A. Texte à trous : conjuguer le verbe au bon temps",
  intro: "Écrire la forme complète du verbe (avec l’auxiliaire). Les formes contractées sont acceptées.",
  text: "Last summer, Tom [1] (decide) to visit Scotland. He [2] (never / be) there before, so he was very excited. On the first day, while he [3] (walk) along the river, it [4] (start) to rain. By the time he [5] (find) a café, he [6] (walk) in the rain for an hour and he was soaking wet. When he was a child, he [7] (hate) rain, but now he [8] (be) used to it. Two years later, Tom [9] (move) to Edinburgh. Before he left, he [10] (work) in a bank for five years. In those days he [11] (go) to the gym every evening. When I visited him last month, he [12] (write) a guidebook about the city, and he [13] (already / finish) six chapters. This weekend he [14] (not / go) out: he [15] (stay) at home to finish the book. And look at those dark clouds: it [16] (snow) tonight!",
  gaps: [
   [["decided"], "Moment fini (last summer) → past simple."],
   [["had never been"], "Antérieur à « was very excited » + never… before → past perfect ; never entre had et le participe."],
   [["was walking"], "Action longue en cours, interrompue par la pluie (while) → past continuous."],
   [["started"], "Action courte qui interrompt → past simple."],
   [["found"], "Ici, by the time + past simple ; c’est l’autre verbe qui est au past perfect."],
   [["had been walking"], "Durée (for an hour) jusqu’à un moment passé + trace (soaking wet) → past perfect continuous."],
   [["hated", "used to hate"], "Habitude ou état passé fini (when he was a child) → past simple ou used to. Pas would : hate est un état."],
   [["is"], "be used to = être habitué, au présent (now)."],
   [["moved"], "Moment fini (two years later) → past simple."],
   [["had worked", "had been working"], "Durée (for five years) jusqu’à un moment passé (before he left) → past perfect, simple ou continu."],
   [["went", "used to go", "would go"], "Habitude passée (in those days, every evening) → past simple, used to ou would (action répétée)."],
   [["was writing"], "En cours au moment de ma visite → past continuous."],
   [["had already finished"], "Terminé avant ma visite (moment passé) → past perfect ; already entre had et le participe."],
   [["is not going to go", "is not going"], "Décision déjà prise → be going to (le present continuous pour un plan organisé est hors contrôle)."],
   [["is going to stay", "is staying"], "Intention déjà décidée → be going to (present continuous accepté, mais hors contrôle)."],
   [["is going to snow"], "Preuve visible (look at those dark clouds) → going to."]
  ]
 },
 fix: {
  title: "B. Chaque phrase contient une erreur : écrire la phrase correcte",
  items: [
   ["I have seen this film last week.", ["I saw this film last week."], "last week = moment fini → past simple."],
   ["I was needing help yesterday.", ["I needed help yesterday."], "need est statif : pas de forme continue, même au passé."],
   ["By the time we got there, the shop closed.", ["By the time we got there, the shop had closed.", "By the time we got there, the shop had already closed."], "Antérieur à notre arrivée (by the time) → past perfect."],
   ["Did you used to play tennis?", ["Did you use to play tennis?"], "Après did : use sans d."],
   ["I’m used to get up early.", ["I am used to getting up early."], "be used to + -ing."],
   ["Call me when you will arrive.", ["Call me when you arrive."], "Après when (idée de futur) : présent, jamais will."],
   ["We were going to the beach every day last summer.", ["We went to the beach every day last summer.", "We used to go to the beach every day last summer.", "We would go to the beach every day last summer."], "Actions répétées → past simple (ou used to / would), pas le past continuous."],
   ["When I was a child, I would have a red bike.", ["When I was a child, I used to have a red bike.", "When I was a child, I had a red bike."], "have (posséder) est un état → used to (ou past simple), jamais would."]
  ]
 },
 conj: {
  title: "C. Conjuguer le verbe au bon temps",
  items: [
   ["Look at those clouds! It ___ (rain).", ["is going to rain"], "Preuve visible → going to."],
   ["I’m exhausted. I think I ___ (go) to bed early tonight.", ["will go"], "Décision prise en parlant, avec I think → will."],
   ["When we got to the station, the train ___ (already / leave).", ["had already left"], "Antérieur à notre arrivée → past perfect ; already entre had et le participe."],
   ["It was the first time she ___ (fly) alone.", ["had flown", "had ever flown"], "It was the first time + past perfect ; fly – flew – flown."],
   ["I ___ (sleep) when the phone rang.", ["was sleeping"], "Action longue interrompue → past continuous."],
   ["By 2020, they ___ (know) each other for ten years.", ["had known"], "Durée jusqu’à un moment passé + verbe statif → past perfect simple, pas continu."],
   ["At 8 o’clock last night, I ___ (have) dinner.", ["was having"], "En cours à un moment passé précis → past continuous ; have = manger (action)."],
   ["Her eyes were red because she ___ (cry).", ["had been crying"], "Trace d’une activité avant un moment passé → past perfect continuous."]
  ]
 },
 mcq: {
  title: "D. Choisir la bonne réponse",
  items: [
   ["___ I open the window for you?", ["Will", "Shall", "Do", "Am"], 1, ["Pas will pour une offre en question avec I.", "Shall I…? = proposer.", "Do I open…? = habitude.", "Am I open…? : forme impossible."]],
   ["She has already bought the paint: she ___ the kitchen this weekend.", ["will paint", "is going to paint", "paints", "has painted"], 1, ["will = décision prise sur le moment ; ici la décision est déjà prise (la peinture est achetée).", "Décision déjà prise → be going to.", "Le présent simple ne sert pas à exprimer une intention.", "Present perfect : pas un futur."]],
   ["My grandfather ___ a beard, but he shaved it off years ago.", ["would have", "used to have", "was having", "is used to having"], 1, ["would ne s’emploie pas pour un état.", "État passé fini → used to.", "have (posséder) est statif.", "is used to = être habitué : sens faux."]],
   ["By the time she moved to Paris, she ___ in Brussels for five years.", ["lived", "has lived", "had lived", "was living"], 2, ["N’indique pas l’antériorité par rapport à by the time.", "Present perfect impossible avec un repère passé.", "Antérieur à un moment passé (by the time) → past perfect.", "Past continuous : pas une durée jusqu’à un moment passé."]],
   ["When I was a child, I ___ climb trees every day.", ["would", "used", "was used to", "am used to"], 0, ["would + base : habitude passée (action répétée).", "Il manque to : used to climb.", "be used to + -ing = être habitué : sens et forme faux.", "Présent : sens faux."]],
   ["While I ___, my phone rang.", ["showered", "was showering", "have showered", "had showered"], 1, ["Action complète : n’exprime pas l’action en cours.", "Action longue interrompue → past continuous.", "Present perfect impossible dans un récit passé.", "La douche serait finie avant l’appel : sens faux."]],
   ["“I’m thirsty.” “Wait, I ___ get you a glass of water.”", ["will", "am going to", "am getting", "get"], 0, ["Décision prise en parlant (offre) → will (I’ll).", "going to = décision déjà prise avant.", "Present continuous = arrangement organisé.", "Présent simple : sens faux."]],
   ["It took me months to ___ used to driving on the left.", ["be", "get", "use", "being"], 1, ["be used to = être habitué (état), pas « mettre des mois à ».", "get used to = s’habituer (processus).", "use to n’existe pas sans did.", "Forme impossible après to."]]
  ]
 },
 key: {
  title: "E. Compléter la deuxième phrase avec le mot donné (2 à 5 mots)",
  items: [
   ["I ate before I came, so I wasn’t hungry.", "already", "I wasn’t hungry because I ___ before I came.", ["had already eaten"], "Antérieur à un moment passé → past perfect ; already entre had et le participe."],
   ["When I was a child, I played chess every Sunday.", "used", "When I was a child, I ___ chess every Sunday.", ["used to play"], "Habitude passée → used to + base."],
   ["I had never visited Rome before that trip.", "first", "It was the ___ Rome.", ["first time I had visited", "first time I had been to"], "It was the first time + past perfect (5 mots maximum)."],
   ["Driving on the left is still strange for me.", "used", "I am ___ on the left.", ["not used to driving"], "be (not) used to + -ing."],
   ["The film started before we arrived at the cinema.", "had", "When we arrived at the cinema, the film ___.", ["had started", "had already started"], "Antérieur à notre arrivée → past perfect."],
   ["There isn’t a cinema in the village any more.", "used", "There ___ a cinema in the village.", ["used to be"], "État passé fini → used to."],
   ["I have decided to sell my car.", "going", "I ___ my car.", ["am going to sell"], "Décision déjà prise → be going to + base."]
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
var root = typeof document !== "undefined" ? document.getElementById("testbody") : null;
if (typeof module !== "undefined") module.exports = { T: T, ok: ok };
if (!root) return;
var h = '<h3>Partie 1 · Grammaire (Units 3 à 6)</h3><p>Format du test en ligne : texte à trous, phrases à corriger, verbes à conjuguer, choix multiple, transformations. Répondre, puis cliquer sur « Corriger ». Les formes contractées (I’ve, isn’t…) sont acceptées. <span class="pill b-en">Entraînement</span></p>';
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
var best = null; try { best = localStorage.getItem("en-test-best"); } catch (e) {}
h += '<div class="row"><button class="btn fill" id="tgo">Corriger</button><button class="btn" id="treset">Recommencer</button><span class="score" id="tsc">' + (best != null ? "Meilleur score : " + best + " / " + total : "") + '</span></div>';
root.innerHTML = h;
var val = function (id) { var e = root.querySelector('[data-t="' + id + '"]'); return e ? e.value : ""; };
var mark = function (ok_, a, why) { return (ok_ ? '<span class="good">✓ Juste</span>' : '<span class="bad">✗ Réponse attendue :</span> <b>' + esc(a) + '</b>') + ' <span class="why">— ' + why + '</span>'; };
document.getElementById("tgo").addEventListener("click", function () {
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
  if (best == null || sc > +best) { best = sc; try { localStorage.setItem("en-test-best", sc); } catch (e) {} }
  document.getElementById("tsc").textContent = "Score : " + sc + " / " + total + " (meilleur : " + best + ")";
});
document.getElementById("treset").addEventListener("click", function () { root.querySelectorAll("input[type=text]").forEach(function (e) { e.value = ""; e.style.borderColor = ""; }); root.querySelectorAll("input[type=radio]").forEach(function (e) { e.checked = false; }); root.querySelectorAll("[data-fb],[data-f]").forEach(function (e) { e.innerHTML = ""; }); });
})();
