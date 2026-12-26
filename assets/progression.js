/* Page « Ma progression » : crée, saisit ou supprime le code ; tout le reste est dans synchro.js. */
(() => {
const $ = s => document.querySelector(s), S = window.SYNCHRO, souci = $('#souci'), err = $('#err'), champ = $('#code');
const pan = t => { souci.textContent = t || ''; souci.hidden = !t; };
const ETATS = { plein: 'Ta progression est trop lourde pour être envoyée. Elle reste intacte sur cet appareil.', memoire: 'Ce navigateur n’a plus de place pour recevoir la suite. Rien n’a été perdu.', erreur: 'Le serveur ne répond pas. Un nouvel essai aura lieu tout seul.', attente: 'Pas de connexion. Ta progression partira dès le retour d’internet.' };
const peindre = () => {
  const c = S.code(), e = S.etat(); $('#libre').hidden = !!c; $('#relie').hidden = !c; if (!c) return;
  $('#montre').textContent = c; $('#etat').textContent = e?.etat === 'ok' ? 'Dernière synchronisation : ' + new Date(e.t).toLocaleString('fr-BE', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) + '.' : ETATS[e?.etat] || 'Synchronisation en cours…';
};
const occupe = async (b, f) => { b.disabled = true; pan(); try { await f(); } catch { pan(navigator.onLine ? 'Le serveur ne répond pas. Réessaie dans quelques minutes : rien n’a changé sur cet appareil.' : 'Pas de connexion internet. Rien n’a changé sur cet appareil.'); } b.disabled = false; peindre(); };
$('#creer').onclick = e => occupe(e.currentTarget, S.creer);
const faux = t => { err.textContent = t || ''; err.hidden = !t; champ.setAttribute('aria-invalid', !!t); if (t) champ.focus(); };
$('#f').onsubmit = e => { e.preventDefault(); const c = S.propre(champ.value); if (!c) return faux('Un code compte vingt lettres et chiffres. Vérifie qu’il n’en manque pas.'); faux(); occupe($('#f .btn'), async () => { if (await S.relier(c)) location.replace('/progression/'); else faux('Ce code n’existe pas, ou sa copie en ligne a été supprimée.'); }); };
const copier = async (t, b) => { const n = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copié'; setTimeout(() => { b.textContent = n; }, 1800); } catch { pan('La copie est refusée par le navigateur : recopie le code à la main.'); } };
$('#copier').onclick = e => copier(S.code(), e.currentTarget);
$('#partager').onclick = async e => { const b = e.currentTarget, url = location.origin + '/progression/#' + S.code(); if (!navigator.share) return copier(url, b); try { await navigator.share({ title: 'Ma progression', url }); } catch (x) { if (x.name !== 'AbortError') copier(url, b); } };
$('#maintenant').onclick = e => occupe(e.currentTarget, S.synchroniser);
$('#dissocier').onclick = () => { if (confirm('Dissocier cet appareil ? Ta progression y reste, mais ne suivra plus celle des autres. Garde ton code pour le relier plus tard.')) occupe($('#dissocier'), () => S.dissocier()); };
$('#effacer').onclick = () => { if (confirm('Supprimer la copie en ligne ? Le code ne fonctionnera plus et tous tes appareils seront dissociés. Chacun garde la progression qu’il contient.')) occupe($('#effacer'), () => S.dissocier(true)); };
// lien reçu de l'autre appareil : le code est prérempli, jamais accepté sans un clic (un lien piégé enverrait ta progression à un inconnu)
const recu = () => { const c = S.propre(decodeURIComponent(location.hash.slice(1))); if (!c) return; history.replaceState(null, '', location.pathname); if (S.code() === S.montrer(c)) return; if (S.code()) return pan('Cet appareil est déjà relié à un autre code. Dissocie-le d’abord si tu veux en changer.'); champ.value = S.montrer(c); champ.scrollIntoView({ block: 'center' }); champ.focus({ preventScroll: true }); };
addEventListener('synchro', peindre); addEventListener('hashchange', recu); peindre(); recu();
})();