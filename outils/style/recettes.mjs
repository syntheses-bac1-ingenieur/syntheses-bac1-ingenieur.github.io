// Recettes de composants. « & » = sélecteur(s) de la page ; les noms en MAJUSCULES sont remplacés par les options.
export const NUIT=`--papier:#121514;--papier-2:#1b201d;--papier-3:#262c29;--encre:#e8edea;--encre-2:#aab5af;--encre-3:#8d9892;--filet:#2b322e;--filet-2:#4a5650;--filet-3:#e8edea;--vert:#5fc59d;--vert-2:#7dd5b2;--vert-pale:#162a21;--sur-vert:#08130e;--laiton:#d8b36a;--laiton-2:#e0c07f;--laiton-pale:#2d2614;--rouge:#f0918a;--rouge-pale:#341b19;--bleu:#93b5f0;--bleu-pale:#192338;--violet:#c0a2ee;--violet-pale:#271f38;--ok:#6ed0a5;--ok-pale:#15291f;--ko:#f0918a;--ko-pale:#341b19;--ombre:none;`;
// surface laquée : mêmes jetons, valeurs « instrument »
export const LAQUE=NUIT.replace('--papier:#121514','--papier:#111413').replace('--papier-2:#1b201d','--papier-2:#1d2320').replace('--papier-3:#262c29','--papier-3:#2a312d');
// une fiche bristol posée sur la laque garde des jetons clairs
export const FICHE='color-scheme:light;--papier:#fff;--papier-2:#f4f6f5;--papier-3:#e9edeb;--encre:#101413;--encre-2:#4c5752;--encre-3:#64706a;--filet:#dfe4e2;--filet-2:#b7c1bc;--vert:#0f6b4a;--vert-2:#0a5238;--sur-vert:#fff;--laiton-pale:#f7f0df;--laiton-2:#7a5716;--rouge:#a8322a;--rouge-pale:#f9ebe9;--bleu:#2857a4;--bleu-pale:#eaf0fa;--ok:#14704a;--ok-pale:#e4f2eb;--ko:#a8322a;--ko-pale:#f9ebe9;';
export const FICHE_NUIT='color-scheme:dark;--papier:#242b28;--papier-2:#2d3531;--papier-3:#37403c;--encre:#e8edea;--encre-2:#b4beb9;--encre-3:#99a49e;--filet:#3a433f;--filet-2:#5a6660;--vert:#5fc59d;--vert-2:#7dd5b2;--sur-vert:#08130e;--laiton-pale:#3a311a;--laiton-2:#e0c07f;--rouge:#f0918a;--rouge-pale:#46241f;--bleu:#93b5f0;--bleu-pale:#24314a;--ok:#6ed0a5;--ok-pale:#1b3529;--ko:#f0918a;--ko-pale:#46241f;';
const ic=n=>`content:"";display:inline-block;flex:none;width:1.1em;height:1.1em;background:currentColor;-webkit-mask:var(--ic-${n}) center/contain no-repeat;mask:var(--ic-${n}) center/contain no-repeat`;
export const R={
  // L'essentiel du chapitre : seul grand aplat teinté de la page
  essentiel:`&{background:var(--vert-pale);border-radius:var(--r);padding:1.35rem 1.5rem 1.5rem}
&>TITRE{display:block;margin:0 0 .7rem;font-size:1.125rem;font-weight:660;font-stretch:108%;letter-spacing:-.01em;color:var(--vert-2)}
[data-theme=nuit] &>TITRE{color:var(--vert)}
& ul{margin:0;padding-left:1.15rem}& li+li{margin-top:.5rem}& li::marker{color:var(--vert)}`,
  // Encadré « grand livre » : filet, libellé dans la marge, contenu à droite
  encadre:`&{display:flow-root;border-top:1px solid var(--filet-2);padding:.9rem 0 .5rem}
&>LABEL{display:block;margin:0 0 .3rem;font-size:.9375rem;font-weight:650;line-height:1.45;color:TON}
&>:last-child{margin-bottom:0}&>:not(LABEL)+*{margin-top:.55rem}
@container colonne (min-width:40rem){&{padding-left:10.5rem}&>LABEL{float:left;clear:left;width:9.5rem;margin:.1rem 0 0 -10.5rem;padding-right:.5rem;text-wrap:balance}}`,
  // même contenu, sans colonne de marge (cellules étroites)
  serre:`&{padding-left:0!important}&>LABEL{float:none!important;width:auto!important;margin:0 0 .3rem!important}`,
  piege:`&{background:var(--rouge-pale);border-radius:var(--r);padding:1.1rem 1.35rem 1.25rem}
&>LABEL{display:flex;align-items:center;gap:.5rem;margin:0 0 .4rem;font-size:1rem;font-weight:660;line-height:1.4;color:var(--rouge)}
&>LABEL::before{${ic('alerte')}}
&>:last-child{margin-bottom:0}& ul,& ol{margin:0;padding-left:1.15rem}& li+li{margin-top:.45rem}& li::marker{color:var(--rouge)}`,
  // À retenir : typographie, deux filets de laiton
  cle:`&{border-block:1px solid var(--laiton);padding:1rem 0 1.05rem;font-size:1.125rem;font-weight:600;font-stretch:102%;line-height:1.45;text-wrap:pretty}
& small{display:block;margin-top:.3rem;font-size:.9375rem;font-weight:400;font-stretch:100%;line-height:1.5;color:var(--encre-2)}`,
  neutre:`&{background:var(--papier-2);border-radius:var(--r);padding:1.1rem 1.35rem 1.2rem}&>:first-child{margin-top:0}&>:last-child{margin-bottom:0}`,
  exercice:`&{border-top:1px solid var(--filet-2);padding:1.25rem 0 2rem;margin:0}
&>:first-child{margin-top:0}&>:last-child{margin-bottom:0}`,
  // Solution : bouton discret puis bloc teinté
  solution:`&>summary{display:inline-flex;align-items:center;gap:.55rem;min-height:2.75rem;padding:.35rem 1rem .35rem .85rem;border:1px solid var(--filet-2);border-radius:var(--r-s);background:var(--papier);color:var(--encre);font-size:.9375rem;font-weight:620;line-height:1.3;list-style:none;cursor:pointer;transition:background-color .14s ease,border-color .14s ease,transform .14s var(--sortie)}
&>summary::-webkit-details-marker{display:none}
&>summary::before{${ic('bas')};width:.95em;height:.95em;transition:transform .2s var(--sortie)}
&[open]>summary::before{transform:rotate(180deg)}
&>summary:active{transform:scale(.98)}
&>summary:hover{border-color:var(--encre)}
&[open]>summary{background:var(--papier-3);border-color:transparent}
&>CORPS{margin-top:.75rem;background:var(--papier-2);border-radius:var(--r);padding:1.1rem 1.35rem 1.25rem}
&>CORPS>:first-child{margin-top:0}&>CORPS>:last-child{margin-bottom:0}`,
  // même chose quand la page utilise un bouton suivi d'un bloc
  solbouton:`&{display:inline-flex;align-items:center;gap:.55rem;min-height:2.75rem;padding:.35rem 1rem .35rem .85rem;border:1px solid var(--filet-2);border-radius:var(--r-s);background:var(--papier);color:var(--encre);font:620 .9375rem/1.3 var(--police);cursor:pointer;transition:background-color .14s ease,border-color .14s ease,transform .14s var(--sortie)}
&::before{${ic('bas')};width:.95em;height:.95em;transition:transform .2s var(--sortie)}
&[aria-expanded=true]::before{transform:rotate(180deg)}
&:active{transform:scale(.98)}
&:hover{border-color:var(--encre)}
&[aria-expanded=true]{background:var(--papier-3);border-color:transparent}
&+CORPS{margin-top:.75rem;background:var(--papier-2);border-radius:var(--r);padding:1.1rem 1.35rem 1.25rem}
&+CORPS>:first-child{margin-top:0}&+CORPS>:last-child{margin-bottom:0}`,
  option:`&{display:flex;align-items:baseline;justify-content:flex-start;gap:.65rem;width:100%;min-height:2.875rem;padding:.7rem .95rem;border:1px solid var(--filet-2);border-radius:var(--r-s);background:var(--papier);color:var(--encre);font:450 1rem/1.42 var(--police);text-align:left;cursor:pointer;transition:border-color .14s ease,background-color .14s ease,transform .14s var(--sortie)}
&:not([disabled]):active{transform:scale(.99)}
&:not([disabled]):hover{border-color:var(--encre);background:var(--papier-2)}
&[disabled]{cursor:default;opacity:1}
&:is(JUSTE){border-color:var(--ok);background:var(--ok-pale);color:var(--encre);font-weight:600}
&:is(FAUX){border-color:var(--ko);background:var(--ko-pale);color:var(--encre)}
&:is(JUSTE)::after,&:is(FAUX)::after{${ic('coche')};margin-left:auto;align-self:center;background:var(--ok)}
&:is(FAUX)::after{-webkit-mask-image:var(--ic-croix);mask-image:var(--ic-croix);background:var(--ko)}`,
  question:`&{border-top:1px solid var(--filet-2);padding:1.35rem 0 1.6rem}
&>ENONCE{margin:0 0 .95rem;font-size:1.0625rem;font-weight:620;line-height:1.45;max-width:42rem}`,
  retour:`&{margin-top:.9rem;font-size:.9688rem;line-height:1.55;color:var(--encre-2)}& b{color:var(--encre)}`,
  // Instrument : surface laquée, jetons sombres
  outil:`&{color-scheme:dark;JETONS background:var(--papier);color:var(--encre);border-radius:var(--r-l);padding:clamp(1.15rem,3vw,1.85rem)}
&>:first-child{margin-top:0}&>:last-child{margin-bottom:0}
& a{color:var(--vert)}& :focus-visible{outline-color:var(--laiton)}`,
  segment:`&{display:flex;flex-wrap:wrap;gap:.4rem}`,
  puce:`&{display:inline-flex;align-items:center;gap:.4rem;min-height:2.5rem;padding:.35rem .85rem;border:1px solid var(--filet-2);border-radius:var(--r-s);background:transparent;color:var(--encre);font:560 .9375rem/1.25 var(--police);text-align:left;cursor:pointer;transition:background-color .14s ease,border-color .14s ease,color .14s ease,transform .14s var(--sortie)}
&:active{transform:scale(.97)}
&:hover{border-color:var(--encre)}
&:is(ACTIF){background:var(--encre);border-color:var(--encre);color:var(--papier)}`,
  // Liste de chapitres (page d'accueil d'une synthèse)
  sommaire:`&{list-style:none;margin:0;padding:0;border-top:1px solid var(--encre)}`,
  // Résultat d'un calculateur
  resultat:`&{margin-top:1.25rem;padding-top:1.1rem;border-top:1px solid var(--filet-2);font-variant-numeric:tabular-nums}& .big{font-size:clamp(1.75rem,1.4rem + 1.4vw,2.5rem);font-weight:640;font-stretch:115%;letter-spacing:-.02em;line-height:1.1;color:var(--laiton)}`,
};
const PISTE=/(^|[\n}])\s*/;
// développe & (liste de sélecteurs) sans dépendre du nesting natif
export function appliquer(nom,sel,opt={}){
  let c=R[nom]; if(!c) throw new Error('recette inconnue '+nom);
  const S=Array.isArray(sel)?sel.join(','):sel, G=S.includes(',')?`:is(${S})`:S;
  for(const [k,v] of Object.entries(opt)) c=c.replaceAll(k,v);
  const reste=c.match(/(?<![\w-])(LABEL|TITRE|TON|CORPS|JUSTE|FAUX|ENONCE|ACTIF|JETONS)\b/); if(reste) throw new Error(`${nom}: option ${reste[0]} manquante`);
  return c.replaceAll('&',G);
}
