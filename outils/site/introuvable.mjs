export default {
  url:'/404.html',sortie:'404.html',fichier:'introuvable',actif:'',classe:'perdu',sansAvert:true,
  titre:'Page introuvable · Synthèses Bac 1 IG',desc:'Cette adresse ne mène à aucune page du site.',extra:'<meta name="robots" content="noindex">',
  html:({scene})=>`<main id="main"><div class="k-intro tete accueil">${scene('comptabilite')}<div class="k-wrap"><h1>Le compte n’y est pas</h1><p class="k-lead">Cette adresse ne mène à aucune page. Elle a peut-être changé pendant la refonte du site.</p><p class="sorties"><a class="btn" href="/">Voir les synthèses</a><a class="btn sec" href="/videos/">Voir les vidéos</a></p></div></div></main>`,
  css:`
.perdu .sorties{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.6rem}
.perdu .btn{background:#d8b36a;border-color:#d8b36a;color:#0b0d0c}.perdu .btn.sec{background:none;border-color:#4a544f;color:var(--sur-laque)}
@media(min-width:68rem){.perdu .tete.accueil{min-height:32rem}.perdu .tete.accueil .scene{right:var(--bord)}}`
};
