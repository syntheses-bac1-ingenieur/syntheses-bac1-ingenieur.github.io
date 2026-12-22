/* Lecture des nombres tapés à la main, commune à toutes les pages qui calculent. Essai : node outils/essais/nombre.mjs
   Acceptés : espaces des milliers, virgule ou point décimal, « % », « € », vrai signe moins (−).
   « 12.000 » vaut douze mille dans les cours qui écrivent ainsi leurs milliers (milliers = true : comptabilité, droit).
   Ailleurs il peut se lire 12000 ou 12 : la page le dit au lieu de deviner. */
function lireNombre(texte, milliers) {
  const brut = String(texte ?? '').trim();
  let t = brut.replace(/^€\s*|\s*[€%]$/g, '').replace(/[−–]/g, '-').replace(/^([-+])\s+/, '$1').replace(/(\d)\s(?=\d{3}(?!\d))/g, '$1');
  if (!t) return null;
  if (/^[-+]?[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(t)) {
    if (!milliers && /^[^.]+\.\d+$/.test(t)) throw Error(`«\u00a0${brut}\u00a0» peut se lire ${t.replace('.', '')} ou ${t.replace('.', ',')}\u00a0: écrire l’un des deux.`);
    t = t.replace(/\./g, '');
  }
  t = t.replace(',', '.');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t) || !isFinite(t)) throw Error(`«\u00a0${brut.slice(0, 40)}\u00a0» n’est pas un nombre.`);
  return Number(t);
}
// un champ refusé est marqué, et l'erreur sait de quel champ elle vient
function refuser(champ, message) { champ.setAttribute('aria-invalid', 'true'); throw Object.assign(Error(message), { champ }); }
// pendant la frappe, « 12 00 » ou un signe seul sont des nombres en cours d'écriture, pas des erreurs
function lireChamp(champ, milliers) {
  let v; try { v = lireNombre(champ.value.replace(/\s/g, '').replace(/^[-+−–]$/, ''), milliers); } catch (e) { refuser(champ, e.message); }
  champ.removeAttribute('aria-invalid'); return v;
}
function direErreur(sortie, message) { if (sortie.textContent === message) return; const p = document.createElement('p'); p.className = 'illisible'; if (!sortie.closest('[aria-live]')) p.setAttribute('role', 'alert'); p.textContent = message; sortie.replaceChildren(p); }
// une saisie illisible prend la place du résultat : jamais un résultat faux, jamais l'ancien
const garder = (calcul, sortie) => () => { try { calcul(); } catch (e) { if (!e.champ) throw e; direErreur(sortie, e.message); } };
