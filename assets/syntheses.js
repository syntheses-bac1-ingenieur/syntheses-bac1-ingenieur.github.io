/* Habillage commun des synthèses : barre noire, en-tête, pied de page et animations.
   window.S_PAGE est défini dans chaque synthèse : {m: matière, t: titre, d: sous-titre, c: couleur, v: lien vidéos} */
(function(){
  var P=window.S_PAGE||{},d=document,root=d.documentElement;
  root.classList.add('s-js');
  if(P.c)root.style.setProperty('--k-acc',P.c);
  function el(h){var t=d.createElement('template');t.innerHTML=h.trim();return t.content.firstChild}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var logo='<a class="s-logo" href="/" aria-label="Accueil des synthèses"><i>IG</i><span>Synthèses Bac 1</span></a>';

  function init(){
    /* Barre du haut */
    var bar=d.querySelector('.topbar');
    if(bar){
      var w=bar.querySelector('.k-wrap')||bar;
      w.insertBefore(el(logo),w.firstChild);
    }else{
      bar=el('<div class="s-bar"><div class="s-wrap">'+logo+'<span class="s-mat">'+esc(P.m)+'</span></div></div>');
      var av=d.querySelector('body>p.av,body>.k-avert');
      if(av)av.after(bar);else d.body.insertBefore(bar,d.body.firstChild);
    }
    addEventListener('scroll',function(){bar.classList.toggle('s-sc',scrollY>8)},{passive:true});

    /* En-tête noir et fondu */
    var acts='<a class="s-btn p" href="/#cours">Toutes les synthèses</a>'+(P.v?'<a class="s-btn" href="'+esc(P.v)+'" target="_blank" rel="noopener">Vidéos ↗</a>':'');
    var head=el('<header class="s-head"><div class="in"><div><p class="s-crumb"><a href="/">Accueil</a><i>/</i><a href="/#cours">Cours</a><i>/</i><span>'+esc(P.t)+'</span></p><p class="s-mat2"><span class="dot"></span>'+esc(P.m)+'</p></div><div class="s-acts">'+acts+'</div></div></header>');
    var fade=el('<div class="s-fade" aria-hidden="true"></div>');
    bar.after(head);head.after(fade);

    /* Pied de page */
    d.body.appendChild(el('<div class="s-fade r" aria-hidden="true"></div>'));
    d.body.appendChild(el('<footer class="s-foot"><div class="in">'+logo+'<nav aria-label="Liens du site"><a href="/">Accueil</a><a href="/#cours">Cours</a><a href="/#videos">Vidéos</a><a href="/#commentaires">Commentaires</a><a href="https://www.instagram.com/krtl.erkan/" target="_blank" rel="noopener">Instagram</a></nav></div></footer>'));

    /* Les liens internes au site s'ouvrent dans le même onglet */
    d.querySelectorAll('a[href^="/"][target=_blank]').forEach(function(a){a.removeAttribute('target')});

    /* Apparition au défilement */
    if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('s-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
    d.querySelectorAll('.k-intro,.k-chead,details.sec,.k-foot,.k-ptools,.w>h2,.w>.box,.w>table').forEach(function(x){
      var r=x.getBoundingClientRect();
      if(r.top<innerHeight&&r.bottom>0&&r.height)return; /* déjà visible : pas d'effet */
      x.classList.add('s-rv');io.observe(x);
    });
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();
