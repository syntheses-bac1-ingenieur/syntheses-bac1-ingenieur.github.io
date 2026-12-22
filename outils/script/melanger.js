/* QCM : ordre d'affichage des réponses, tiré au hasard. Donne les numéros d'origine, car les réponses gardées dans le navigateur s'y réfèrent. */
function melanger(options) { const p = options.map((_, i) => i); for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p; }
