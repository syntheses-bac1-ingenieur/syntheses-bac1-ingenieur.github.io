// Matière d'examen de droit : data-x sur un bloc (n : pas demandé, p : à survoler), data-s sur une section (k, m, p, n).
export const cssExamen=`
.xleg{margin:0 0 1rem;padding:.9rem 1rem;border-radius:var(--r-s);background:var(--papier-2);font-size:.9375rem}
.xleg p{margin:0 0 .35rem}.xleg ul{margin:0;padding-left:1.2rem}
.xk,details[data-s]>.k-sb :is(b,h4),:where(details[data-s]>.k-sb) td:first-child{text-decoration:underline 2px var(--ok);text-underline-offset:3px}
[data-x=p],details[data-s] [data-x=p]:is(p,li,h4),details[data-s] [data-x=p] :is(b,h4,td,li,p,.nd){text-decoration:underline 1.5px dashed var(--laiton-2);text-underline-offset:3px}
[data-x=n],details[data-s] [data-x=n]:is(p,li,h4),details[data-s] [data-x=n] :is(b,h4,td,li,p,.nd,label,figcaption){text-decoration:underline 1.5px var(--ko);text-underline-offset:3px;color:var(--encre-2)}
details[data-s]>summary h3::after{display:block;margin-top:.2rem;font-size:.875rem;font-weight:600;font-stretch:100%;letter-spacing:0}
details[data-s=k]>summary h3::after{content:"✓ À connaître";color:var(--ok)}
details[data-s=m]>summary h3::after{content:"± À connaître en partie";color:var(--laiton-2)}
details[data-s=p]>summary h3::after{content:"± À survoler";color:var(--laiton-2)}
details[data-s=n]>summary h3::after{content:"✗ Pas demandé";color:var(--ko)}
`;
