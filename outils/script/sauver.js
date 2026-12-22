/* Garde une réponse dans le navigateur. Un échec (mémoire pleine, stockage refusé) s'affiche sous le champ, il ne passe plus inaperçu. */
function sauver(cle, valeur, champ) {
  try { localStorage.setItem(cle, valeur); document.querySelectorAll('.non-garde').forEach(m => { if (m.dataset.cle === cle) m.remove(); }); }
  catch {
    const place = champ.closest('label') || champ; if (place.nextElementSibling?.matches('.non-garde')) return;
    const m = document.createElement('p'); m.className = 'illisible non-garde'; m.dataset.cle = cle; m.setAttribute('role', 'alert');
    m.textContent = 'Non enregistré\u00a0: ce navigateur n’a plus de place ou refuse de garder les réponses.' + (place === champ ? ' Copie la tienne ailleurs avant de fermer la page.' : ''); place.after(m);
  }
}
