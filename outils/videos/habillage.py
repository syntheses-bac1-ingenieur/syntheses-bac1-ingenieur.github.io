"""Habillage, voix et musique des vidéos de droit : python3 outils/videos/habillage.py [numéros…]
Sans numéro : toutes. Demande ffmpeg, numpy et Pillow ; compter trois minutes par vidéo et par cœur.

Part de la vidéo verticale d'avant l'habillage : celle de videos/droit/ si elle vient d'être déposée, sinon celle de l'historique git.
- Image : fond uni à la place des disques, titre et renvoi au syllabus repris de site/videos.json, présentatrice en toge, sa bulle à côté d'elle.
- Son : l'ancienne musique est soustraite (même boucle, même calage), la voix ralentie sans changer de hauteur, puis musique.py ajoutée bien plus bas.
Écrit videos/droit/<nom>.mp4 (720 x 1280), <nom>-pc.mp4 (1280 x 720) et leurs affiches, met à jour les durées de site/videos.json ; relancer ensuite outils/build.mjs.
Ensuite, quiz.py pour les vidéos de quiz.json : sans lui, leur bonne réponse revient en B.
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
Y0, Y1, BAS = 158, 925, 1268             # dans la source : bande du contenu, puis présentatrice et bulle jusqu'au bas du buste
BULLE, SOUS = (976, 1114, 268), 1122     # haut, bas et gauche de la bulle ; bas de son ombre
CREME, ROSE, JAUNE, BLEU = (np.array(c, np.float32) for c in ((254, 243, 226), (255, 210, 193), (254, 218, 140), (183, 219, 243)))
SCENE, ENCRE, GRIS, LAITON, FILET = (233, 238, 235), (36, 20, 66), (92, 98, 104), (134, 94, 22), (208, 216, 212)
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
    """centre, rayon et couleur des disques (lois relevées sur les vidéos)"""
    return (60 + 26.667 * np.sin(.35 * t), 993.333 + 24 * np.cos(.30 * t), 206.67, ROSE), (673.3 + 26.667 * np.sin(.35 * t + 2), 433.33 + 24 * np.cos(.30 * t + 1), 153.5, JAUNE), \
        (526.67 + 26.667 * np.sin(.35 * t + 4), 1140 + 24 * np.cos(.30 * t + 2), 98, BLEU)


class Fond:
    def __init__(self, neuf): self.neuf = np.float32(neuf); self.T = {id(c): table(c, neuf, e) for c, e in ((CREME, 22), (ROSE, 18), (JAUNE, 18), (BLEU, 18))}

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


# ---------------------------------------------------------------- toge d'avocat

TOGE, PLI, SATIN, LINGE, OMBRE = (34, 35, 44), (54, 56, 69), (47, 49, 61), (252, 251, 247), (206, 208, 214)


class Toge:
    """remplace le pull de la présentatrice (coin de 380 pixels de large rendu par Fond, à partir de la ligne 936) par une toge, un rabat plissé et une épitoge bordée de blanc"""
    def __init__(self, pull):
        c = np.arange(64, dtype=np.float32) * 4 + 2; q = np.stack(np.meshgrid(c, c, c, indexing='ij'), -1).reshape(-1, 3); pull = np.float32(pull)
        # part du pull dans chaque couleur : pixel = part x pull + reste x voisin (fond, linge, cheveux, peau)
        X = np.float32([SCENE, (255, 255, 255), (60, 35, 24), (242, 196, 124), (215, 160, 100)]); V = pull - X
        s = np.clip(((q[:, None] - X) * V).sum(2) / (V * V).sum(1), 0, 1); res = np.abs(q[:, None] - X - s[..., None] * V).max(2); b = res.argmin(1); n = np.arange(len(b))
        self.part, self.strict = (np.where((res[n, b] < e) & (s[n, b] > m), s[n, b], 0).astype(np.float32) for e, m in ((48, .12), (26, .4))); self.ecart = np.float32(TOGE) - pull; self.bas = 204.
        k = 4; im = Image.new('RGBA', (252 * k, 200 * k)); d = ImageDraw.Draw(im); P = lambda *p: [(x * k, (y + 20) * k) for x, y in p]    # y = 0 : bas du col
        for x0, x1 in ((112, 96), (84, 62), (164, 180), (192, 208)): d.line(P((x0, 34), ((x0 + x1) / 2, 90), (x1, 170)), fill=PLI + (255,), width=2 * k, joint='curve')
        d.polygon(P((118, -14), (131, 2), (133, 170), (117, 170), (112, 40)), fill=SATIN + (255,)); d.polygon(P((158, -14), (145, 2), (143, 170), (159, 170), (164, 40)), fill=SATIN + (255,))
        d.line(P((138, 60), (138, 170)), fill=PLI + (255,), width=2 * k)
        for y in (78, 98): d.ellipse(P((135, y), (141, y + 6)), fill=PLI + (255,))
        # épitoge : bande posée sur l'épaule gauche, trois rangs de fourrure blanche
        d.polygon(P((172, -22), (188, -18), (194, 76), (174, 78)), fill=(20, 21, 28, 255)); d.line(P((172, -22), (174, 78)), fill=PLI + (255,), width=k)
        for y in (50, 62, 74): d.polygon(P((173, y), (193, y - 2), (194, y + 6), (173.5, y + 8)), fill=LINGE + (255,))
        # rabat : deux pans plissés qui s'évasent
        for y, h, l in ((26, 34, 19), (-4, 38, 15)):
            d.polygon(P((131, y), (145, y), (138 + l, y + h), (138 + l * .5, y + h + 4), (138, y + h + 1), (138 - l * .5, y + h + 4), (138 - l, y + h)), fill=LINGE + (255,))
            for t in (-.62, -.22, .22, .62): d.line(P((138 + 7 * t, y + 5), (138 + l * t, y + h - 1)), fill=OMBRE + (255,), width=round(1.3 * k))
        a = np.asarray(im.resize((252, 200), Image.LANCZOS), np.float32); self.calque = np.zeros((430, 380, 4), np.float32); self.calque[230:430, :252] = a

    def __call__(self, q, bulle):
        k = q >> 2; k = (k[..., 0].astype(np.int32) << 12) | (k[..., 1].astype(np.int32) << 6) | k[..., 2]; a = self.part[k]
        a[:150, 70:188] = a[150:172, 70:172] = 0; a[172:194, 120:157] = self.strict[k[172:194, 120:157]]    # visage et cou : la peau et la bouche peuvent avoir la couleur du pull
        if bulle: a[BULLE[0] - 936:BULLE[1] - 936, BULLE[2]:] = 0
        # le col suit la respiration : son bas est lu au milieu du buste ; caché par une main, il garde sa place
        z = q[180:225, 134:143].min(2).mean(1); b = np.flatnonzero(z > 225)
        if len(b) > 4 and b[-1] < 43: i = b[-1]; self.bas += .5 * (180 + i + np.clip((z[i + 1] - 80) / 170, 0, 1) - self.bas)
        r = q + a[..., None] * self.ecart; y = 250 - self.bas; i = int(np.floor(y)); u = y - i
        # le calque est décalé d'une fraction de pixel : pas de sautillement
        c = (1 - u) * self.calque[i:i + len(q)] + u * self.calque[i + 1:i + 1 + len(q)]; r += (np.clip(a, 0, 1) * c[..., 3] / 255)[..., None] * (c[..., :3] - r)
        return np.clip(r + .5, 0, 255).astype(np.uint8)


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


def partie(v): return 'Partie ' + str(v['p'][0]) if len(v['p']) == 1 else 'Parties ' + ', '.join(map(str, v['p'][:-1])) + ' et ' + str(v['p'][-1])


def insecables(t): return t.replace(' :', '\u00a0:').replace(' ?', '\u00a0?').replace('p. ', 'p.\u00a0')


def socle_vertical(v):
    im = Image.new('RGB', (W, H), SCENE); d = ImageDraw.Draw(im); r = f" · {v['r']}" if v.get('r') else ''
    ecrit(d, 42, 54, insecables(partie(v) + r), 'SemiBold', (23, 22, 21, 20), 640, 1, LAITON)
    t = insecables(v['t']); un = police('Bold', 30).getlength(t) <= 640; ecrit(d, 42, 100 if un else 88, t, 'Bold', (36, 34, 32, 30) if un else (28, 26), 640, 1 if un else 2, ENCRE, 1.16)
    d.rectangle([42, 136, W - 43, 137], fill=FILET); return np.array(im)


def socle_pc(v):
    im = Image.new('RGB', (1280, 720), SCENE); d = ImageDraw.Draw(im)
    ecrit(d, 44, 66, partie(v), 'SemiBold', (24,), 540, 1, LAITON)
    y = ecrit(d, 44, 120, insecables(v['t']), 'Bold', (42, 38, 34), 580, 3, ENCRE, 1.2)
    if v.get('r'): ecrit(d, 44, y - 4, insecables(v['r']), 'SemiBold', (20, 18), 540, 2, GRIS, 1.4)
    return np.array(im)


def bulle(f):
    """vrai si la bulle est entière : son intérieur est blanc sur les bords"""
    z = f[985:1105, 284:674].min(2); return min(z[:3].min(), z[-3:].min(), z[:, :5].min(), z[:, -4:].min()) >= 230


def pointe():
    """pointe de la bulle, tournée vers la présentatrice : 30 x 42 pixels, transparence entre 0 et 1"""
    k = 8; im = Image.new('RGBA', (30 * k, 42 * k), (255, 255, 255, 0)); d = ImageDraw.Draw(im); T = [(x * k, y * k) for x, y in ((22.5, 7), (4, 21), (22.5, 35))]
    d.polygon(T + [(29 * k, 35 * k), (29 * k, 7 * k)], fill=(255, 255, 255, 255)); d.line(T, fill=ENCRE + (255,), width=round(2.8 * k), joint='curve')
    a = np.array(im.resize((30, 42), Image.LANCZOS), np.float32); a[..., 3] /= 255; return a


POINTE = pointe()


def compose(f, t, V, P, scene, toge, rangs=None):
    """les deux images, verticale et PC"""
    v, p = V.copy(), P.copy(); b = bulle(f)
    # le chronomètre du quiz déborde sur l'ancienne ligne « Syllabus » : sa moitié droite est libre, l'autre est son reflet
    f[Y0:186, 47:610] = CREME; c = f[Y0:186, 610:680]; f[Y0:186, 540:610] = c[:, ::-1]
    z = scene(f, Y0, BAS, W, t); q = z[936 - Y0:, :380]; q[:] = toge(q, b); haut, elle = z[:Y1 - Y0], z[Y1 - Y0:]; n = len(elle)
    elle[SOUS - Y1:, 380:] = SCENE                                      # sous la bulle, à droite de la main : rien que le disque bleu
    if b:
        elle[985 - Y1:1105 - Y1, 273:684] = f[985:1105, 273:684]; elle[1010 - Y1:1052 - Y1, 273:284] = 255    # sous-titre intact
        o = elle[1112 - Y1:SOUS - Y1, 285:672]; m = np.minimum(np.median(o[:, 95:], 1).mean(1) / np.mean(SCENE), 1)[:, None, None] * np.float32(SCENE); i = np.abs(o - m).max(2) < 45; o[i] = np.broadcast_to(m, o.shape)[i]    # ombre unie, sauf sous le bras
        o = elle[1010 - Y1:1052 - Y1, 246:276]; o[:] = (o + POINTE[..., 3:] * (POINTE[..., :3] - o) + .5).astype(np.uint8)
    if rangs: rangs(haut)
    v[Y0:Y1] = haut; v[H - n:] = elle
    p[29:691, 676:] = np.asarray(Image.fromarray(haut).resize((621, 662), Image.LANCZOS))[:, :604]; p[720 - n:, :694] = elle[:, :694]
    return v, p


# ---------------------------------------------------------------- son

def lire(source):
    """en mono ; rematrix_maxval : la moyenne des deux voies, sinon ffmpeg monte les vidéos stéréo de 3 dB et la musique ne se soustrait plus"""
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', source, '-af', 'aresample=ochl=mono:rematrix_maxval=1', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32)


def son(source, cible, images, retouche=None):
    a = lire(source); b = lire(ICI + 'musique.flac'); voix = a - b[np.arange(len(a)) % len(b)]
    niveau = lambda x, q: np.quantile(np.sqrt((x[:len(x) // 2205 * 2205].reshape(-1, 2205) ** 2).mean(1)), q)
    assert niveau(voix, .04) < .3 * niveau(a, .04), f'ancienne musique mal soustraite : {source}'
    if retouche: voix = retouche(voix)
    voix *= min(VOIX / niveau(voix, .7), .93 / np.abs(voix).max())
    voix = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-af', f'atempo={ALLURE}', '-f', 'f32le', '-'], input=voix.tobytes(), capture_output=True, check=True).stdout, np.float32)
    n = round(images / 30 / ALLURE * SR); x = np.zeros(n, np.float32); x[:min(n, len(voix))] = voix[:n]
    m = musique.boucle(); t = np.arange(n) / SR; x += m[np.arange(n) % len(m)] * NIVEAU * np.minimum(1, t / 1.5) * np.minimum(1, (n / SR - t) / 2.5)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'aac', '-b:a', '64k', cible], input=x.astype(np.float32).tobytes(), check=True)


# ---------------------------------------------------------------- vidéo entière

def ancienne(source):
    """vrai si la vidéo n'a pas encore l'habillage : haut crème et pastille foncée"""
    f = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', source, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, np.uint8)
    return f.size == W * H * 3 and np.abs(f.reshape(H, W, 3)[5:80, 5:-5] - CREME).max() < 24


def ecrire(cible, l, h, piste, crf):
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{l}x{h}', '-r', str(30 * ALLURE), '-i', '-', *(['-i', piste, '-map', '0:v', '-map', '1:a', '-c:a', 'copy'] if piste else []),
                             '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                             '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-tune', 'animation', '-crf', str(crf), '-g', '250', '-movflags', '+faststart', cible], stdin=subprocess.PIPE)


def instant(n, coupure):
    """âge des disques à l'image n ; pendant la mise en situation, ils repassent à l'envers puis à l'endroit (voir situations.py)"""
    k = -1 if coupure is None else n - coupure; return (n if k < 0 else n - N if k >= N else coupure - 400 + (399 - k if k < 400 else k - 400)) / 30


def images(source, v, coupure, quiz=None, debut=0):
    """numéro et images habillées (verticale, PC) à partir de l'image debut ; coupure : première image de la mise en situation, ou None ; quiz : voir quiz.py"""
    V, P, scene, toge, n = socle_vertical(v), socle_pc(v), Fond(SCENE), None, debut
    lit = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '1', '-i', source, '-vf', f'trim=start_frame={debut},scale=flags=accurate_rnd+full_chroma_int,format=rgb24', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    try:
        while len(b := lit.stdout.read(W * H * 3)) == W * H * 3:
            f = np.frombuffer(bytearray(b), np.uint8).reshape(H, W, 3); toge = toge or Toge(np.median(f[1190:1235, 90:180].reshape(-1, 3), 0))
            if quiz: quiz.avant(f, n)
            yield n, compose(f, instant(n, coupure), V, P, scene, toge, quiz and (lambda haut: quiz.rangs(haut, n))); n += 1
        assert lit.wait() == 0, source
    finally: lit.kill(); lit.wait()


def habiller(source, v, coupure, travail):
    """source : vidéo verticale d'avant l'habillage ; coupure : première image de la mise en situation, ou None"""
    nom = v['f']; t = f'{travail}/{nom}'; assert ancienne(source), f'mise en page inconnue : {source}'
    total = int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', source], capture_output=True, text=True).stdout)
    son(source, t + '.m4a', total); sorties = ecrire(t + '.mp4', W, H, t + '.m4a', 26), ecrire(t + '-pc.mp4', 1280, 720, t + '.m4a', 28); n = 0
    for n, I in images(source, v, coupure):
        for s, i in zip(sorties, I): s.stdin.write(i.tobytes())
        if n == 135: vues = I
    n += 1; assert n == total, nom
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
