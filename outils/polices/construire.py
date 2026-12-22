# Sous-ensembles de polices. Mona Sans porte un nom réservé (OFL) : toute version modifiée doit être renommée -> « Synthese Sans ».
import sys
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib import instancer
import os; W=os.environ.get('POLICES',os.path.dirname(os.path.abspath(__file__)))+'/'  # dossier contenant MonaSans, Inter, NotoMath et src-firamath/FiraMath-Regular.otf
R=lambda a,b:set(range(a,b+1))
LAT=R(0x20,0x7e)|R(0xa0,0xff)|{0x132,0x133,0x152,0x153,0x160,0x161,0x178,0x17d,0x17e,0x192,0x2c6,0x2dc}|R(0x2002,0x200b)|{0x202f}|R(0x2010,0x2015)|R(0x2018,0x2022)|{0x2026,0x2030,0x2039,0x203a,0x2044,0x20ac,0x2116,0x2122}
MATH={0x2190,0x2191,0x2192,0x2193,0x2194,0x2195,0x2196,0x2197,0x2198,0x2199,0x2212,0x2260,0x2264,0x2265,0x2248,0x221a,0x221e,0x222b,0x2211,0x220f,0x2713,0x25cf,0x25cb,0x3c0,0x3bc}|R(0x2070,0x208e)|{0x2153,0x2154,0x215b,0x215c,0x215d,0x215e,0xbc,0xbd,0xbe}
def noms(f,fam,ver):
    n=f['name']; garde=[r for r in n.names if r.nameID in(0,13,14)]
    n.names=garde
    for i,v in{1:fam,2:'Regular',3:fam+' '+ver,4:fam,5:'Version '+ver,6:fam.replace(' ','')}.items(): n.setName(v,i,3,1,0x409)
def sub(f,uni,feats):
    o=subset.Options(); o.layout_features=feats; o.name_IDs=['*']; o.notdef_outline=True; o.hinting=False; o.desubroutinize=True; o.drop_tables+=['DSIG','STAT','MVAR'] if False else ['DSIG']
    s=subset.Subsetter(o); s.populate(unicodes=uni); s.subset(f)
def ajoute(f,cp,de,facteur=None):
    c=f.getBestCmap()
    if cp in c or de not in c: return
    g=c[de]
    for t in f['cmap'].tables:
        if t.isUnicode(): t.cmap[cp]=g
def chiffres(f):
    # chiffres tabulaires d'origine : zéro barré, allure de code. On les reconstruit depuis les chiffres courants, centrés dans la chasse du zéro.
    from fontTools.ttLib.tables._g_l_y_f import Glyph,GlyphComponent
    from fontTools.ttLib.tables.TupleVariation import TupleVariation
    gl,gv,hm=f['glyf'],f['gvar'].variations,f['hmtx']; av=f['HVAR'].table.AdvWidthMap.mapping if f['HVAR'].table.AdvWidthMap else None
    T=hm['zero'][0]; N=['zero','one','two','three','four','five','six','seven','eight','nine']
    def dav(g): return [(v.axes,v.coordinates[-3][0] if v.coordinates[-3] else 0) for v in gv[g]]
    for n in N:
        t=n+'.tf'; dx=round((T-hm[n][0])/2)
        c=GlyphComponent(); c.glyphName=n; c.x,c.y=dx,0; c.flags=0x0204 if n=='zero' else 0x0004
        g=Glyph(); g.numberOfContours=-1; g.components=[c]; gl[t]=g; g.recalcBounds(gl)
        hm[t]=(T,g.xMin); V=[]
        for ax,d in dav('zero'): V.append(TupleVariation(ax,[(round(d/2),0),(0,0),(d,0),(0,0),(0,0)]))
        for ax,d in dav(n): V.append(TupleVariation(ax,[(-round(d/2),0),(0,0),(0,0),(0,0),(0,0)]))
        gv[t]=V
        if av: av[t]=av['zero']
def ecrit(f,nom): f.flavor='woff2'; f.save(W+nom); import os; print(nom,os.path.getsize(W+nom)//1024,'Ko')
FE=['kern','calt','tnum','lnum','ccmp','locl','mark','mkmk','case','frac','sups','subs','zero']
for src,nom,fam,lim in[('MonaSans%5Bwdth,wght%5D.ttf','synthese-sans.woff2','Synthese Sans',{'wdth':(94,125),'wght':(400,800)}),('MonaSans-Italic%5Bwdth,wght%5D.ttf','synthese-sans-italique.woff2','Synthese Sans',{'wdth':100,'wght':(400,700)})]:
    f=TTFont(W+src); chiffres(f); ajoute(f,0x202f,0x2009); ajoute(f,0x202f,0x20); sub(f,LAT|MATH,FE); f=instancer.instantiateVariableFont(f,lim); noms(f,fam,'1.0'); ecrit(f,nom)
SY=set(map(ord,'Δ⇒α′β∂⇔λδ″γεΣ⁻⁺ⁿᵢⱼᵉʳ⊕⊖✗⚠τʃɪəɒρσȳᵃ‾φθΩηωⁱₙₓᵗ⅔µψχζκνξΓΛΠΦΨ✓'))
f=TTFont(W+'Inter.ttf'); 
for a,b in((0x2714,0x2713),(0x2718,0x2717),(0x2715,0x2717)): ajoute(f,a,b)
sub(f,SY|{0x2714,0x2718,0x2715},['kern','ccmp','mark']); f=instancer.instantiateVariableFont(f,{'opsz':14,'wght':(400,700)}); noms(f,'Synthese Symboles','1.0'); ecrit(f,'synthese-symboles.woff2')
f=TTFont(W+'NotoMath.ttf'); 
for t in('MATH',): 
    if t in f: del f[t]
sub(f,set(map(ord,'ℝ∈ℕ∛⊂ℚℤ∘∪∥∎∉∩⊆∅∀∃⟂∝≡↦⟨⟩ℂ∧∨¬⊥∇∑')),['kern']); noms(f,'Synthese Maths','1.0'); ecrit(f,'synthese-maths.woff2')
# Formules MathML : Fira Math (OFL, sans nom réservé), table MATH conservée (fractions, racines, sommes, accolades extensibles)
f=TTFont(W+'src-firamath/FiraMath-Regular.otf'); ajoute(f,0x203e,0xaf)
IT=set(range(0x1D434,0x1D468))-{0x1D455}|{0x210E}|set(range(0x1D6E2,0x1D71C))
FO=R(0x20,0x7e)|{0xa0,0xb0,0xb1,0xb2,0xb7,0xd7,0xe9,0xe8,0xaf,0x203e,0x302,0x304,0x305}|set(map(ord,'ΔΣαβγδελμπρσθφχ…′″→⇒⇔∂∑∏∫−≈≠≤≥√∞'))|R(0x2061,0x2064)&set(f.getBestCmap())
sub(f,(IT|FO)&set(f.getBestCmap()),['kern','ccmp','ssty','dtls','mark','mkmk']); noms(f,'Synthese Formules','1.0'); ecrit(f,'synthese-formules.woff2')
g=TTFont(W+'synthese-formules.woff2'); print('MATH' in g,len(g.getGlyphOrder()))
