/* Onglet Temps › Test en ligne : partie vocabulaire (Units 2, 4, 6), autonome */
(function () {
var V = [
 {id: "w", t: "F. Changer la forme du mot en capitales si nécessaire", it: [
  ["I don’t know anyone who finds statistics ___.", "ENJOY", ["enjoyable"], "Adjectif après finds sth : enjoy → enjoyable. Unit 4."],
  ["An ___ is a group of people who meet for a specific reason.", "ASSOCIATE", ["association"], "Nom après an : associate → association. Unit 4."],
  ["Everyone was surprised by the sudden ___ of the singer on stage.", "APPEAR", ["appearance"], "Nom après the sudden : appear → appearance. Unit 6."],
  ["My grandfather made this old ___ table himself.", "WOOD", ["wooden"], "Adjectif de matière devant un nom : wood → wooden. Unit 6."],
  ["She works as a ___ in a science lab.", "RESEARCH", ["researcher"], "Personne : research → researcher. Unit 6."],
  ["Ski ___ is very expensive to buy.", "EQUIP", ["equipment"], "Nom indénombrable (is) : equipment, jamais *equipments. Unit 4."],
  ["She is very ___: she hates losing.", "COMPETE", ["competitive"], "Adjectif après very : compete → competitive. Unit 4."],
  ["___, it didn’t rain during the match.", "FORTUNE", ["fortunately"], "Adverbe en tête de phrase : fortune → fortunate → fortunately. Unit 4."],
  ["He has a deep ___ of football history.", "KNOW", ["knowledge"], "Nom après a deep : know → knowledge. Unit 4."],
  ["My ___ in the final was much taller than me.", "OPPOSE", ["opponent"], "Personne contre qui on joue : opponent. Unit 4."],
  ["The ___ of the telephone changed communication.", "INVENT", ["invention"], "Nom (la chose inventée) : invention ; la personne = inventor. Unit 6."],
  ["Marie Curie was a famous ___.", "SCIENCE", ["scientist"], "Personne : science → scientist. Unit 6."],
  ["The internet was a ___ invention.", "REVOLUTION", ["revolutionary"], "Adjectif devant un nom : revolutionary. Unit 6."],
  ["Can you give me an ___ for being late?", "EXPLAIN", ["explanation"], "Nom après an : explain → explanation (attention : -plan-, pas *explaination). Unit 6."],
  ["It’s ___ to finish this in one day.", "POSSIBLE", ["impossible"], "Le sens demande le contraire : im- + possible. Unit 6."]]},
 {id: "g", t: "G. Écrire un seul mot dans chaque trou", it: [
  ["It is high ___ that you started to take responsibility for your actions!", ["time"], "it’s high time + prétérit. Unit 4."],
  ["I’m afraid of ___, so I never climb ladders.", ["heights"], "afraid of heights = avoir le vertige. Unit 4."],
  ["Don’t hurry: take your ___.", ["time"], "take your time = prendre son temps. Unit 4."],
  ["There is little ___ of our team winning the cup.", ["chance"], "little chance of doing = peu de chances de. Unit 4."],
  ["It’s your ___ to throw the dice.", ["turn"], "it’s your turn = c’est ton tour. Unit 4."],
  ["Why don’t you have a ___? It’s easy.", ["go"], "have a go = essayer. Unit 4."],
  ["Tennis is very popular ___ young people.", ["with", "among"], "popular with / among. Unit 4."],
  ["She concentrated ___ her training before the Olympics.", ["on"], "concentrate on. Unit 4."],
  ["My brother is mad ___ football.", ["about"], "mad about = fou de. Unit 4."],
  ["Scientists carried ___ an experiment on mice.", ["out"], "carry out an experiment = réaliser une expérience. Unit 6."],
  ["___ average, our students sleep seven hours a night.", ["on"], "on average = en moyenne. Unit 6."],
  ["After a long discussion, we came to the ___ that the plan was too expensive.", ["conclusion"], "come to / reach the conclusion that. Unit 6."],
  ["I’m really looking forward ___ seeing you.", ["to"], "look forward to + -ing. Unit 6."],
  ["The fire resulted ___ the closure of the factory.", ["in"], "result in = entraîner ; result from = résulter de. Unit 6."]]},
 {id: "m", mcq: true, t: "H. Choisir la bonne réponse", it: [
  ["If you always try to ___, we will always be proud of you.", ["do the best", "do your best", "make your best", "be your best"], 1, ["Il faut le possessif : do your best.", "do your best = faire de son mieux. Unit 4.", "make ne s’emploie pas dans cette expression.", "Expression incorrecte ici."]],
  ["The boxer was knocked out in the second round of the fight. Boxing takes place in a ___.", ["ring", "court", "pitch", "rink"], 0, ["ring : boxe.", "court : tennis, basket.", "pitch : football, rugby.", "rink : patinoire."]],
  ["Millions of ___ watched the final on TV.", ["spectators", "viewers", "crowds", "witnesses"], 1, ["spectators = public sur place, au stade.", "viewers = téléspectateurs. Unit 4.", "crowd = foule sur place.", "witness = témoin (d’un crime, d’un accident)."]],
  ["Despite all our planning and hard work, the event did not ___ as we had hoped.", ["come up", "come into", "come off", "come on"], 2, ["come up = survenir, être abordé.", "come into = hériter.", "come off = réussir, se passer comme prévu. Unit 6.", "come on = progresser ; commencer (émission)."]],
  ["Our team ___ the match 3-0.", ["won", "beat", "scored", "earned"], 0, ["win + match / prix.", "beat + adversaire (beat Spain), pas un match.", "score + but.", "earn = gagner de l’argent."]],
  ["The tennis ___ said the ball was out.", ["referee", "umpire", "judge", "coach"], 1, ["referee : football, rugby, boxe.", "umpire : tennis, cricket.", "judge : tribunal, concours.", "coach = entraîneur."]],
  ["Football is played on a ___.", ["court", "pitch", "track", "ring"], 1, ["court : tennis, basket.", "pitch : football, rugby.", "track : piste d’athlétisme.", "ring : boxe."]],
  ["When I was younger I was hit by a hockey ___.", ["stick", "rod", "racket", "bat"], 0, ["hockey stick = crosse.", "rod = canne à pêche.", "racket = raquette.", "bat = batte (cricket, baseball)."]],
  ["The match ended in a ___: 1-1.", ["draw", "equal", "tie-up", "even"], 0, ["draw = match nul.", "equal = égaler, égal.", "Expression inexistante ici.", "even = pair, égal (adjectif)."]],
  ["Who ___ penicillin?", ["invented", "discovered", "created", "found out"], 1, ["invent = créer ce qui n’existait pas.", "discover = trouver ce qui existait déjà.", "create ne convient pas pour une substance naturelle.", "find out = apprendre une information."]],
  ["My car’s ___ is making a strange noise.", ["machine", "engine", "motor", "device"], 1, ["machine = appareil.", "engine = moteur de voiture, d’avion.", "motor = petit moteur électrique.", "device = appareil, dispositif."]],
  ["Scientists have made a lot of ___ in cancer research.", ["progress", "progresses", "a progress", "progressions"], 0, ["progress est indénombrable.", "Pas de pluriel.", "Pas de a / an.", "Mot qui ne convient pas ici."]]]},
 {id: "p", t: "I. Remplacer les mots soulignés par un phrasal verb à la bonne forme (écrire seulement le phrasal verb)", it: [
  ["Can we [postpone] tomorrow’s meeting to Friday?", ["put off", "put tomorrow’s meeting off", "put off tomorrow’s meeting"], "put off = reporter. ≠ bring forward (avancer). Unit 4."],
  ["The champion [eliminated] his opponent in the first round.", ["knocked out"], "knock out = éliminer ; prétérit knocked. Unit 4."],
  ["Please [continue] telling your story.", ["carry on", "go on"], "carry on + -ing = continuer."],
  ["Why don’t you [participate] in the game?", ["join in"], "join in = participer. Unit 4."],
  ["I can’t [tolerate] his rudeness any more.", ["put up with"], "put up with = supporter."],
  ["My computer [stopped working] this morning.", ["broke down"], "break down = tomber en panne ; prétérit broke."],
  ["Scientists finally [found] a solution.", ["came up with", "worked out"], "come up with = trouver (une idée) ; work out = trouver la solution."],
  ["Can you [discover] what time the museum opens?", ["find out"], "find out = découvrir, se renseigner."],
  ["She [started] yoga last year.", ["took up"], "take up = commencer un loisir ; prétérit took."]]}
];
function base(s) {
  s = " " + String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?,;:"“”\[\]]/g, " ") + " ";
  return s.replace(/won't/g, "will not").replace(/can't/g, "cannot").replace(/n't/g, " not").replace(/\s+/g, " ").trim();
}
function ok(input, ans) { var v = base(input); return ans.some(function (a) { return base(a) === v; }); }
if (typeof module !== "undefined") module.exports = { V: V, ok: ok };
var root = typeof document !== "undefined" ? document.getElementById("vocabbody") : null;
if (!root) return;
var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
var inp = function (id) { return '<input type="text" data-v="' + id + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:16em">'; };
var h = '<h3 style="margin-top:32px">Partie 2 · Vocabulaire (Units 4 et 6)</h3><p>Même format que le test en ligne : mot à transformer, un mot par trou, choix multiple, phrasal verb. <span class="pill b-en">Entraînement</span></p>';
V.forEach(function (S) {
  h += '<div class="ex"><h4>' + S.t + '</h4>' + S.it.map(function (it, i) {
    var q = esc(it[0]).replace("___", '<span class="muted">…</span>').replace(/\[([^\]]+)\]/, "<u>$1</u>");
    if (S.mcq) { var p = melanger(it[1]); [it[1], it[2], it[3]] = [p.map(j => it[1][j]), p.indexOf(it[2]), p.map(j => it[3][j])]; }
    if (S.mcq) return '<div style="margin:14px 0"><b>' + (i + 1) + '.</b> ' + q + '<div class="row">' + it[1].map(function (o, j) { return '<label style="display:flex;gap:6px;align-items:center;min-height:40px;margin-right:12px"><input type="radio" name="v' + S.id + i + '" value="' + j + '"> ' + "abcd"[j] + '. ' + esc(o) + '</label>'; }).join("") + '</div><div data-vf="' + S.id + i + '"></div></div>';
    return '<div style="margin:14px 0"><b>' + (i + 1) + '.</b> ' + q + (S.id === "w" ? ' <b>(' + it[1] + ')</b>' : "") + '<div class="row">' + inp(S.id + i) + '</div><div data-vf="' + S.id + i + '"></div></div>';
  }).join("") + '</div>';
});
var total = V.reduce(function (a, S) { return a + S.it.length; }, 0), best = null;
try { best = localStorage.getItem("en-vocab-best"); } catch (e) {}
h += '<div class="row"><button class="btn fill" id="vgo">Corriger le vocabulaire</button><button class="btn" id="vreset">Recommencer</button><span class="score" id="vsc">' + (best != null ? "Meilleur score : " + best + " / " + total : "") + '</span></div>';
root.innerHTML = h;
document.getElementById("vgo").addEventListener("click", function () {
  var sc = 0;
  V.forEach(function (S) { S.it.forEach(function (it, i) {
    var f = root.querySelector('[data-vf="' + S.id + i + '"]'), r;
    if (S.mcq) {
      var c = root.querySelector('input[name="v' + S.id + i + '"]:checked'), j = c ? +c.value : -1; r = j === it[2];
      f.innerHTML = (r ? '<span class="good">✓ Juste</span>' : '<span class="bad">✗ Réponse : ' + "abcd"[it[2]] + '. ' + esc(it[1][it[2]]) + '</span>') + '<ul class="tight">' + it[3].map(function (t, k) { return '<li><b class="' + (k === it[2] ? "good" : "bad") + '">' + "abcd"[k] + '</b> ' + t + '</li>'; }).join("") + '</ul>';
    } else {
      var ans = S.id === "w" ? it[2] : it[1], why = S.id === "w" ? it[3] : it[2], e = root.querySelector('[data-v="' + S.id + i + '"]');
      r = ok(e.value, ans); e.style.borderColor = r ? "var(--k-ok,#1d7a46)" : "var(--k-bad,#b42318)";
      f.innerHTML = (r ? '<span class="good">✓ Juste</span>' : '<span class="bad">✗ Réponse attendue :</span> <b>' + esc(ans.join(" / ")) + '</b>') + ' <span class="why">— ' + why + '</span>';
    }
    sc += r;
  }); });
  if (best == null || sc > +best) { best = sc; try { localStorage.setItem("en-vocab-best", sc); } catch (e) {} }
  document.getElementById("vsc").textContent = "Score : " + sc + " / " + total + " (meilleur : " + best + ")";
});
document.getElementById("vreset").addEventListener("click", function () { root.querySelectorAll("input[type=text]").forEach(function (e) { e.value = ""; e.style.borderColor = ""; }); root.querySelectorAll("input[type=radio]").forEach(function (e) { e.checked = false; }); root.querySelectorAll("[data-vf]").forEach(function (e) { e.innerHTML = ""; }); });
})();
