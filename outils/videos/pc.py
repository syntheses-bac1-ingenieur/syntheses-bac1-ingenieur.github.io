"""Version PC (1280 x 720) des vidéos verticales de droit civil : python3 outils/videos/pc.py [numéros…]
Sans numéro : celles qui n'ont pas encore de version PC. Demande ffmpeg, numpy et Pillow ; compter deux minutes par vidéo.

La mise en page d'origine est constante : en-tête, zone de contenu, personnage et bulle. On la réduit à 90 %
et on la redispose : en-tête, titre et personnage à gauche, contenu à droite. Le son est copié tel quel.
Écrit videos/droit/<nom>-pc.mp4 et videos/affiches/<nom>-pc.webp ; relancer ensuite outils/build.mjs.
"""
import json, math, os, subprocess, sys
os.environ['OPENBLAS_NUM_THREADS'] = '1'     # une vidéo par cœur, pas une matrice
from concurrent.futures import ProcessPoolExecutor, as_completed
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ICI = os.path.dirname(os.path.abspath(__file__)) + '/'; VID = ICI + '../../videos/'
E = .9; W, H = 648, 1152                 # source réduite
L, HT, COL = 1280, 720, 632              # toile, et largeur de la colonne de gauche
FOND = np.array([254, 243, 226], np.float32); ROSE = np.array([255, 210, 193], np.float32); ENCRE = (36, 20, 66)
# couleurs opaques relevées dans la zone que recouvre le disque rose
PAL = np.array([[255, 255, 255], [36, 20, 66], [106, 62, 159], [255, 106, 86], [36, 184, 168], [255, 200, 66], [60, 177, 115], [45, 125, 208], [231, 70, 77],
                [225, 246, 234], [122, 198, 250], [30, 26, 52], [242, 190, 154]], np.float32)
VP = PAL - ROSE; VP2 = (VP * VP).sum(1)
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32) + .5
RAMPE = np.clip((np.arange(18, dtype=np.float32) + .5) / 18, 0, 1)[None, :, None]


def disque(t):
    """centre du disque rose dans la source réduite (loi relevée sur les vidéos)"""
    return (60 + 26.667 * math.sin(.35 * t)) * E, (993.333 + 24 * math.cos(.30 * t)) * E, 186.


def sans_rose(f, t, haut, bas):
    """remplace le disque rose par le fond crème dans f[haut:bas], sans toucher à ce qui est posé dessus"""
    cx, cy, r = disque(t); y0 = max(haut, int(cy - r) - 3); x1 = int(cx + r) + 4
    if y0 >= bas: return
    p = f[y0:bas, :x1].astype(np.float32); d = np.hypot(XX[y0:bas, :x1] - cx, YY[y0:bas, :x1] - cy)
    cov = np.clip((r - d) / 1.6 + .5, 0, 1); dans = cov > 0; bg = FOND + cov[..., None] * (ROSE - FOND)
    e = p - bg; m = np.abs(e).max(2); al = np.zeros(m.shape, np.float32)
    i = dans & (m > 5)
    if i.any():
        q = e[i]; k = cov[i]                                            # n x 3
        V = VP[None] + (1 - k)[:, None, None] * (ROSE - FOND) if (k < 1).any() else None
        if V is None: s = q @ VP.T / VP2; v = s[..., None] * VP
        else: s = (q[:, None] * V).sum(2) / (V * V).sum(2); v = s[..., None] * V
        s = np.clip(s, 0, 1); res = np.abs(q[:, None] - (v if V is None else s[..., None] * V)).max(2)
        b = res.argmin(1); n = np.arange(len(b)); a = s[n, b]; rb = res[n, b]
        al[i] = np.where(rb > 34, 1, a)                                 # couleur inconnue : opaque
    n = p + (1 - al)[..., None] * (FOND - bg)
    n[dans & (m <= 5)] = FOND
    # au bord du disque, la vidéo d'origine mêle rose et crème (couleur à demi-résolution) : tout ce qui est entre les deux redevient crème
    b = np.abs(d - r) < 5; q = p[b] - FOND; g = ROSE - FOND
    ec = np.abs(q - np.clip(q @ g / (g @ g), 0, 1)[:, None] * g).max(1); w = np.clip((ec - 10) / 10, 0, 1)[:, None]
    n[b] = FOND + w * (n[b] - FOND); dans |= b
    f[y0:bas, :x1] = np.where(dans[..., None], np.clip(n + .5, 0, 255), p).astype(np.uint8)


def coupe(texte, police, largeur):
    lignes, c = [], ''
    for mot in texte.split(' '):
        if police.getlength((c + ' ' + mot).strip()) <= largeur: c = (c + ' ' + mot).strip()
        else: lignes.append(c); c = mot
    return lignes + [c]


def socle(titre, ligne):
    """ce qui ne bouge pas : fond, ligne « Syllabus », titre"""
    im = Image.new('RGB', (L, HT), tuple(int(v) for v in FOND)); d = ImageDraw.Draw(im); police = ImageFont.truetype(ICI + 'Poppins-Bold.ttf', 38); y = 146
    lignes = coupe(titre, police, 560); assert len(lignes) <= 2, titre
    for l in lignes: d.text((35, y), l, font=police, fill=ENCRE); y += 48
    b = np.array(im); b[81:117, 30:30 + ligne.shape[1]] = ligne
    return b


def compose(base, f, t, sans_disque=False):
    c = base.copy(); cx, cy, r = disque(t); cy += 405 - 837
    # le disque rose dépasse au-dessus de la zone du personnage : on en dessine la suite
    y0, x1 = int(cy - r) - 2, int(cx + r) + 3
    k = np.clip(r + .5 - np.hypot(XX[y0:405, :x1] - cx, YY[y0:405, :x1] - cy), 0, 1)[..., None]
    c[y0:405, :x1] = (FOND + k * (ROSE - FOND) + .5).astype(np.uint8)
    c[405:720, :COL] = f[837:1152, :COL]
    c[36:81, :COL] = f[86:131, :COL]
    # le chronomètre du quiz déborde sur la ligne « Syllabus » : sa moitié droite est libre, l'autre est son reflet
    s = f[142:167, 549:612].copy(); c[18:43, COL + 549:COL + 612] = s; c[18:43, COL + 486:COL + 549] = s[:, ::-1]
    f = f.copy() if not f.flags.writeable else f
    if not sans_disque: sans_rose(f, t, 167, 828)
    z = c[43:704, COL:]; z[:] = f[167:828]
    h = z[:10, :486]; h[np.abs(h - FOND).max(2) <= 6] = FOND                # bruit laissé par la ligne « Syllabus » retirée
    z[:, :18] = (FOND + RAMPE * (z[:, :18] - FOND) + .5).astype(np.uint8)   # les cartes qui entrent par la gauche apparaissent en fondu
    return c


ECHELLE = f'scale={W}:{H}:flags=lanczos+accurate_rnd+full_chroma_int,format=rgb24'


def images(source, *avant, vf=ECHELLE):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '1', *avant, '-i', source, '-vf', vf, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        yield np.frombuffer(bytearray(b), np.uint8).reshape(H, W, 3)
    p.stdout.close(); assert p.wait() == 0, source


def une(source, t): return next(images(source, '-ss', f'{t:.3f}', '-t', '0.02'))


def duree(source): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', source], capture_output=True, text=True).stdout)


def ligne_syllabus(source):
    d = duree(source); I = [une(source, d * k)[131:167, 30:536] for k in (.14, .2, .26, .32, .38)]
    return np.median(np.stack(I), 0).astype(np.uint8)


def convertir(source, titre, cible, affiche, instant=lambda n: (n / 30, False)):
    """écrit la vidéo et son affiche ; renvoie le nombre d'images. instant(n) : temps des disques à l'image n, et vrai si le disque rose y est déjà absent du contenu"""
    f = une(source, .5).astype(np.float32); vide = np.abs(f[4:72, 4:-4] - FOND).max(); pastille = np.abs(f[92:98, 80:100] - ENCRE).mean()
    assert vide < 24 and pastille < 24, f'mise en page inconnue : {source} ({vide:.0f}, {pastille:.0f})'
    base = socle(titre, ligne_syllabus(source)); n = 0
    x = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{L}x{HT}', '-r', '30', '-i', '-', '-i', source, '-map', '0:v', '-map', '1:a', '-c:a', 'copy',
                          '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                          '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-tune', 'animation', '-crf', '28', '-g', '250', '-movflags', '+faststart', cible], stdin=subprocess.PIPE)
    for f in images(source):
        c = compose(base, f, *instant(n)); x.stdin.write(c.tobytes())
        if n == 135: vue = c
        n += 1
    x.stdin.close(); assert x.wait() == 0, cible
    Image.fromarray(vue).resize((960, 540), Image.LANCZOS).save(affiche, 'WEBP', quality=82, method=6)   # en dernier : sa présence dit que la vidéo est finie
    return n


def un(nom, titre): return nom, convertir(f'{VID}droit/{nom}.mp4', titre, f'{VID}droit/{nom}-pc.mp4', f'{VID}affiches/{nom}-pc.webp')


if __name__ == '__main__':
    T = {v['f']: v['t'] for g in json.load(open(ICI + '../site/videos.json', encoding='utf-8'))['droit'] for v in g['i']}
    F = [n for n in sorted(T) if os.path.exists(f'{VID}droit/{n}.mp4') and (n[:2] in sys.argv[1:] or len(sys.argv) == 1 and not os.path.exists(f'{VID}affiches/{n}-pc.webp'))]
    with ProcessPoolExecutor() as e:
        for i, x in enumerate(as_completed([e.submit(un, n, T[n]) for n in F]), 1): print(f'{i}/{len(F)}', *x.result(), 'images', flush=True)
