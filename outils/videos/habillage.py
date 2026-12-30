"""Habillage, voix et musique des vidéos de droit : python3 outils/videos/habillage.py [numéros…]
Sans numéro : toutes. Demande ffmpeg, numpy et Pillow ; compter trois minutes par vidéo et par cœur.

Part de la vidéo verticale d'avant l'habillage : celle de videos/droit/ si elle vient d'être déposée, sinon celle de l'historique git.
- Image : fond uni à la place des disques, titre et renvoi au syllabus repris de site/videos.json, présentatrice dans un cadre, sous-titres clairs sur laque.
- Son : l'ancienne musique est soustraite (même boucle, même calage), la voix ralentie sans changer de hauteur, puis musique.py ajoutée bien plus bas.
Écrit videos/droit/<nom>.mp4 (720 x 1280), <nom>-pc.mp4 (1280 x 720) et leurs affiches, met à jour les durées de site/videos.json ; relancer ensuite outils/build.mjs.
Une seule exécution à la fois : deux en même temps écraseraient les durées l'une de l'autre.
"""
import json, os, subprocess, sys, tempfile
os.environ['OPENBLAS_NUM_THREADS'] = '1'     # une vidéo par cœur, pas une matrice
from concurrent.futures import ProcessPoolExecutor, as_completed
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import musique

ICI = os.path.dirname(os.path.abspath(__file__)) + '/'; VID = ICI + '../../videos/'; FICHE = ICI + '../site/videos.json'
ORIGINE = '116619b'                      # dernier état du dépôt avant l'habillage
ALLURE = .92                             # 1 : allure d'origine de la voix
VOIX, NIVEAU = 10 ** (-13 / 20), 10 ** (-37 / 20)     # niveaux efficaces de la voix (la même partout) et de la musique ; l'ancienne musique était à -26 dB
N, SR = 800, musique.SR                  # images de la mise en situation, son
W, H = 720, 1280
Y0, Y1 = 158, 925                        # bande du contenu dans la source
CREME, ROSE, JAUNE = (np.array(c, np.float32) for c in ((254, 243, 226), (255, 210, 193), (254, 218, 140)))
SCENE, CADRE, LAQUE, SUR, SUR2, LAITON = (233, 238, 235), (241, 228, 198), (13, 16, 15), (243, 239, 228), (170, 181, 175), (216, 179, 106)
# couleurs opaques relevées dans les vidéos : elles servent à retrouver la transparence des bords
PAL = np.array([[255, 255, 255], [36, 20, 66], [106, 62, 159], [255, 106, 86], [36, 184, 168], [255, 200, 66], [60, 177, 115], [45, 125, 208], [231, 70, 77], [225, 246, 234],
                [122, 198, 250], [30, 26, 52], [242, 190, 154], [232, 226, 241]], np.float32)
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32) + .5


# ---------------------------------------------------------------- fond

def table(fond, neuf, ecart):
    """ce qu'il faut ajouter à chaque couleur (6 bits par composante) pour passer d'un fond à l'autre sans toucher à ce qui est posé dessus"""
    c = np.arange(64, dtype=np.float32) * 4 + 2; q = np.stack(np.meshgrid(c, c, c, indexing='ij'), -1).reshape(-1, 3) - fond
    V = PAL - fond; s = np.clip(q @ V.T / (V * V).sum(1), 0, 1); res = np.abs(q[:, None] - s[..., None] * V).max(2); b = (res + 12 * (1 - s)).argmin(1); n = np.arange(len(b))   # à ressemblance égale, le plus opaque
    a = np.where(res[n, b] > ecart, 1, s[n, b])                             # couleur inconnue : opaque
    return ((1 - a)[:, None] * (np.float32(neuf) - fond)).round().astype(np.int16)


def disques(t):
    """centre et rayon des disques rose et jaune (lois relevées sur les vidéos)"""
    return (60 + 26.667 * np.sin(.35 * t), 993.333 + 24 * np.cos(.30 * t), 206.67, ROSE), (673.3 + 26.667 * np.sin(.35 * t + 2), 433.33 + 24 * np.cos(.30 * t + 1), 153.5, JAUNE)


class Fond:
    def __init__(self, neuf): self.neuf = np.float32(neuf); self.T = {id(c): table(c, neuf, e) for c, e in ((CREME, 22), (ROSE, 18), (JAUNE, 18))}

    def change(self, z, couleur, marge):
        """les pixels z (n x 3) posés sur un fond de cette couleur, avec le nouveau fond"""
        r = np.empty_like(z); r[:] = self.neuf; c = couleur.astype(int); u = [(z[:, i] >= max(0, c[i] - marge)) & (z[:, i] <= min(255, c[i] + marge)) for i in range(3)]
        i = np.flatnonzero(~(u[0] & u[1] & u[2])); q = z[i].astype(np.int32); k = q >> 2       # le fond uni, majoritaire, n'est pas recalculé
        r[i] = np.clip(q + self.T[id(couleur)][(k[:, 0] << 12) | (k[:, 1] << 6) | k[:, 2]], 0, 255); return r

    def __call__(self, f, y0, y1, x1, t):
        """f[y0:y1, :x1] avec le nouveau fond, sans les disques"""
        z = f[y0:y1, :x1]; r = self.change(z.reshape(-1, 3), CREME, 7).reshape(z.shape)
        for cx, cy, ray, couleur in disques(t):
            a, b, c, d = max(y0, int(cy - ray) - 7), min(y1, int(cy + ray) + 8), max(0, int(cx - ray) - 7), min(x1, int(cx + ray) + 8)
            if a >= b or c >= d: continue
            s = np.s_[a - y0:b - y0, c:d]; dist = np.hypot(XX[a:b, c:d] - cx, YY[a:b, c:d] - cy) - ray; zs, rs = z[s], r[s]; dans = dist < 0
            rs[dans] = self.change(zs[dans], couleur, 9)
            # au bord, la vidéo mêle les deux fonds (couleur à demi-résolution) : ce qui est entre les deux prend la couleur vue de part et d'autre
            # du bord si elle est proche du fond (carte estompée), sinon le fond
            i = np.abs(dist) < 6; q = zs[i] - CREME; g = couleur - CREME; e = np.abs(q - np.clip(q @ g / (g @ g), 0, 1)[:, None] * g).max(1)
            y, x = np.nonzero(i); h = np.abs(x + c + .5 - cx) > np.abs(y + a + .5 - cy); u, v = np.where(h, 0, 18), np.where(h, 18, 0); ym, xm = b - a - 1, d - c - 1
            A, B = (rs[j].astype(np.float32) for j in ((np.maximum(y - u, 0), np.maximum(x - v, 0)), (np.minimum(y + u, ym), np.minimum(x + v, xm))))
            plein = np.where((np.maximum(np.abs(A - self.neuf), np.abs(B - self.neuf)).max(1) <= 13)[:, None], (A + B) / 2, self.neuf); rs[i] = plein + np.clip((e - 14) / 12, 0, 1)[:, None] * (rs[i] - plein)
        return r


# ---------------------------------------------------------------- dessins fixes

def police(nom, px): return ImageFont.truetype(f'{ICI}Poppins-{nom}.ttf', px)


def coupe(texte, f, largeur):
    lignes, c = [], ''
    for mot in texte.split(' '):
        if f.getlength((c + ' ' + mot).strip()) <= largeur: c = (c + ' ' + mot).strip()
        else: lignes.append(c); c = mot
    return [l for l in lignes + [c] if l]


def ecrit(d, x, y, texte, nom, tailles, largeur, lignes, couleur, interligne=1.2):
    """la plus grande taille qui tient ; renvoie le bas du texte"""
    for px in tailles:
        f = police(nom, px); L = coupe(texte, f, largeur)
        if len(L) <= lignes and max(map(f.getlength, L)) <= largeur: break
    else: raise AssertionError(f'texte trop long : {texte}')
    for l in L: d.text((x, y), l, font=f, fill=couleur, anchor='ls'); y += round(px * interligne)
    return y


def arrondi(l, h, r):
    im = Image.new('L', (l * 4, h * 4)); ImageDraw.Draw(im).rounded_rectangle([0, 0, l * 4 - 1, h * 4 - 1], r * 4, fill=255); return np.asarray(im.resize((l, h), Image.LANCZOS), np.float32)[..., None] / 255


def partie(v): return 'Partie ' + str(v['p'][0]) if len(v['p']) == 1 else 'Parties ' + ', '.join(map(str, v['p'][:-1])) + ' et ' + str(v['p'][-1])


def insecables(t): return t.replace(' :', '\u00a0:').replace(' ?', '\u00a0?').replace('p. ', 'p.\u00a0')


PANNEAU = (24, 940, 672, 316)            # vertical : panneau de la présentatrice et des sous-titres
TV, TP = (12, 12, 246, 292), (36, 36, 285, 340)      # cadre de la présentatrice : dans le panneau vertical, dans la colonne de gauche


def socle_vertical(v):
    im = Image.new('RGB', (W, H), SCENE); d = ImageDraw.Draw(im); d.rectangle([0, 0, W, Y0 - 9], fill=LAQUE)
    r = f" · {v['r']}" if v.get('r') else ''
    ecrit(d, 47, 56, insecables(partie(v) + r), 'SemiBold', (23, 22, 21, 20), 640, 1, LAITON)
    t = insecables(v['t']); un = police('Bold', 30).getlength(t) <= 640; ecrit(d, 47, 110 if un else 93, t, 'Bold', (40, 38, 36, 34, 32, 30) if un else (30, 28), 640, 1 if un else 2, SUR, 1.16)
    x, y, l, h = PANNEAU; d.rounded_rectangle([x, y, x + l - 1, y + h - 1], 28, fill=LAQUE)
    return np.array(im)


def socle_pc(v):
    im = Image.new('RGB', (1280, 720), SCENE); d = ImageDraw.Draw(im); d.rectangle([0, 0, 589, 719], fill=LAQUE); x = 348
    ecrit(d, x, 62, partie(v), 'SemiBold', (24, 22), 214, 1, LAITON)
    y = ecrit(d, x, 108, insecables(v['t']), 'Bold', (32, 30, 28, 26, 24), 218, 5, SUR, 1.24)
    if v.get('r'): ecrit(d, x, y + 14, insecables(v['r']), 'SemiBold', (18, 17, 16), 214, 4, SUR2, 1.4)
    return np.array(im)


MASQUES = [arrondi(l, h, 18) for _, _, l, h in (TV, TP)]


def bulle(f):
    """transparence du sous-titre lu dans la bulle, ou None sans bulle entière"""
    z = f[985:1105, 284:674].min(2)
    if min(z[:3].min(), z[-3:].min(), z[:, :5].min(), z[:, -4:].min()) < 230: return None
    return np.clip((251 - f[985:1105, 284:674].mean(2)) / 208, 0, 1)


def pose(toile, a, x, y):
    h, l = a.shape; z = toile[y:y + h, x:x + l]; z[:] = (z + a[..., None] * (np.float32(SUR) - z) + .5).astype(np.uint8)


def compose(f, t, V, P, scene, cadre):
    """les deux images, verticale et PC"""
    v, p = V.copy(), P.copy()
    # le chronomètre du quiz déborde sur l'ancienne ligne « Syllabus » : sa moitié droite est libre, l'autre est son reflet
    f[Y0:186, 47:610] = CREME; c = f[Y0:186, 610:680]; f[Y0:186, 540:610] = c[:, ::-1]
    z = scene(f, Y0, Y1, W, t); v[Y0:Y1] = z; p[7:713, 604:1267] = np.asarray(Image.fromarray(z).resize((663, 706), Image.LANCZOS))
    q = cadre(f, 936, 1244, 252, t)
    for toile, (x, y, l, h), m, (ox, oy) in ((v, TV, MASQUES[0], PANNEAU[:2]), (p, TP, MASQUES[1], (0, 0))):
        im = q[8:8 + h, 4:4 + l] if l == 246 else np.asarray(Image.fromarray(q[:, 3:]).resize((l, round(308 * l / 249)), Image.LANCZOS))[4:4 + h]
        r = toile[oy + y:oy + y + h, ox + x:ox + x + l]; r[:] = (r + m * (im.astype(np.float32) - r) + .5).astype(np.uint8)
    a = bulle(f)
    if a is not None:
        pose(v, a, 290, 1038); pose(p, np.asarray(Image.fromarray(a.astype(np.float32)).resize((507, 156), Image.BILINEAR)), 41, 470)
    return v, p


# ---------------------------------------------------------------- son

def lire(source):
    """en mono ; rematrix_maxval : la moyenne des deux voies, sinon ffmpeg monte les vidéos stéréo de 3 dB et la musique ne se soustrait plus"""
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', source, '-af', 'aresample=ochl=mono:rematrix_maxval=1', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32)


def son(source, cible, images):
    a = lire(source); b = lire(ICI + 'musique.flac'); voix = a - b[np.arange(len(a)) % len(b)]
    niveau = lambda x, q: np.quantile(np.sqrt((x[:len(x) // 2205 * 2205].reshape(-1, 2205) ** 2).mean(1)), q)
    assert niveau(voix, .04) < .3 * niveau(a, .04), f'ancienne musique mal soustraite : {source}'
    voix *= min(VOIX / niveau(voix, .7), .93 / np.abs(voix).max())
    voix = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-af', f'atempo={ALLURE}', '-f', 'f32le', '-'], input=voix.tobytes(), capture_output=True, check=True).stdout, np.float32)
    n = round(images / 30 / ALLURE * SR); x = np.zeros(n, np.float32); x[:min(n, len(voix))] = voix[:n]
    m = musique.boucle(); t = np.arange(n) / SR; x += m[np.arange(n) % len(m)] * NIVEAU * np.minimum(1, t / 1.5) * np.minimum(1, (n / SR - t) / 2.5)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'aac', '-b:a', '80k', cible], input=x.astype(np.float32).tobytes(), check=True)


# ---------------------------------------------------------------- vidéo entière

def ancienne(source):
    """vrai si la vidéo n'a pas encore l'habillage : haut crème et pastille foncée"""
    f = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', source, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, np.uint8)
    return f.size == W * H * 3 and np.abs(f.reshape(H, W, 3)[5:80, 5:-5] - CREME).max() < 24


def ecrire(cible, l, h, piste, crf):
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{l}x{h}', '-r', str(30 * ALLURE), '-i', '-', '-i', piste, '-map', '0:v', '-map', '1:a', '-c:a', 'copy',
                             '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                             '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-tune', 'animation', '-crf', str(crf), '-g', '250', '-movflags', '+faststart', cible], stdin=subprocess.PIPE)


def habiller(source, v, coupure, travail):
    """source : vidéo verticale d'avant l'habillage ; coupure : première image de la mise en situation, ou None"""
    nom = v['f']; t = f'{travail}/{nom}'; assert ancienne(source), f'mise en page inconnue : {source}'
    total = int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', source], capture_output=True, text=True).stdout)
    son(source, t + '.m4a', total); V, P, scene, cadre = socle_vertical(v), socle_pc(v), Fond(SCENE), Fond(CADRE)
    sorties = ecrire(t + '.mp4', W, H, t + '.m4a', 26), ecrire(t + '-pc.mp4', 1280, 720, t + '.m4a', 28); n = 0
    lit = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '1', '-i', source, '-vf', 'scale=flags=accurate_rnd+full_chroma_int,format=rgb24', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    while len(b := lit.stdout.read(W * H * 3)) == W * H * 3:
        # pendant la mise en situation, les disques repassent à l'envers puis à l'endroit (voir situations.py)
        k = -1 if coupure is None else n - coupure; j = n if k < 0 else n - N if k >= N else coupure - 400 + (399 - k if k < 400 else k - 400)
        I = compose(np.frombuffer(bytearray(b), np.uint8).reshape(H, W, 3), j / 30, V, P, scene, cadre)
        for s, i in zip(sorties, I): s.stdin.write(i.tobytes())
        if n == 135: vues = I
        n += 1
    assert lit.wait() == 0 and n == total, nom
    for s in sorties: s.stdin.close(); assert s.wait() == 0, nom
    for s, i, taille in zip(('', '-pc'), vues, ((540, 960), (960, 540))):
        os.replace(f'{t}{s}.mp4', f'{VID}droit/{nom}{s}.mp4'); Image.fromarray(i).resize(taille, Image.LANCZOS).save(f'{VID}affiches/{nom}{s}.webp', 'WEBP', quality=82, method=6)
    os.remove(t + '.m4a'); return round(n / 30 / ALLURE)


def une(v, coupure, travail):
    source = f"{VID}droit/{v['f']}.mp4"
    if not ancienne(source):
        source = f"{travail}/{v['f']}-origine.mp4"
        with open(source, 'wb') as s: subprocess.run(['git', '-C', ICI, 'show', f"{ORIGINE}:videos/droit/{v['f']}.mp4"], stdout=s, check=True)
    d = habiller(source, v, coupure, travail)
    if source.startswith(travail): os.remove(source)
    return v['f'], d


if __name__ == '__main__':
    S = json.load(open(FICHE, encoding='utf-8')); D = json.load(open(ICI + 'situations.json', encoding='utf-8')); V = {v['f'][:2]: v for g in S['droit'] for v in g['i']}
    # dossier de travail à côté des vidéos : le remplacement se fait d'un coup, une exécution interrompue ne laisse pas de vidéo tronquée
    with tempfile.TemporaryDirectory(dir=ICI + '../..', prefix='.habillage-') as travail, ProcessPoolExecutor() as e:
        F = [e.submit(une, V[n], D[n][0] if n in D else None, travail) for n in sys.argv[1:] or sorted(V)]
        for i, x in enumerate(as_completed(F), 1):
            nom, d = x.result(); V[nom[:2]]['d'] = d; open(FICHE, 'w', encoding='utf-8').write(json.dumps(S, ensure_ascii=False, indent=1)); print(f'{i}/{len(F)}', nom, d, 's', flush=True)
