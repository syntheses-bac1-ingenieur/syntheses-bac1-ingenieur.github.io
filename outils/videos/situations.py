"""Ajoute aux vidéos de droit une scène « Mise en situation » de 26,7 s, juste avant le quiz :
    python3 outils/videos/situations.py <voix fr_FR-siwis-medium.onnx> [numéros…]
Sans numéro : toutes les vidéos de situations.json. Demande ffmpeg, numpy, Pillow et piper-tts ; compter cinq minutes par vidéo.
La voix se télécharge sur https://huggingface.co/rhasspy/piper-voices (fr/fr_FR/siwis/medium).

situations.json — numéro : [image de la coupe, titre, cas, cas, cas] ; cas : [icône, situation, verdict, ton, situation dite, réponse dite].
Part toujours de la vidéo d'origine, relue dans l'historique git : on peut donc relancer après avoir corrigé un texte.
Écrit videos/droit/<nom>.mp4 et <nom>-pc.mp4, met à jour les durées de site/videos.json ; relancer ensuite outils/build.mjs.
Une seule exécution à la fois : deux en même temps écraseraient les durées l'une de l'autre.

800 images = 26,667 s = 3 boucles exactes de la musique : image et son restent calés après l'insertion.
"""
import json, os, shutil, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor, as_completed
import pc
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ORIGINE = {'51': '8bfdc7d'}               # état du dépôt où la vidéo est encore sans mise en situation ; 061b8a6 pour toutes les autres
ICI, VID, CREME, ROSE, ENCRE = pc.ICI, pc.VID, pc.FOND, pc.ROSE, pc.ENCRE
N, SR, PAR = 800, 44100, 1470            # images ajoutées, son, échantillons par image
L, H, Y0, Y1 = 720, 1280, 185, 925       # vidéo, et bande redessinée (entre l'en-tête et le personnage)
K = 3                                    # suréchantillonnage des dessins
GAIN = 1.3                               # niveau de la voix dans les vidéos d'origine
# mots que la voix lit mal (« kot » devient « ko ») ; la bulle garde la vraie orthographe
PRONONCE = {'à Mons': 'à Monss', 'kot': 'kotte', 'ONEM': 'Onème', 'Res ': 'Rèss ', "l'abusus": "l'abuzuss", 'non facere': 'nonne fasséré', 'loues ': 'loue ', 'isolent': 'isole',
            **{f'{a} plus': f'{a} pluss' for a in ('Offre', 'nullité,', 'euros,', 'donc', 'bien', 'nettement')}}
ACCENTS = [(106, 62, 159), (255, 106, 86), (36, 184, 168), (60, 177, 115), (45, 125, 208), (231, 70, 77)]
TON = {'ok': (60, 177, 115), 'non': (231, 70, 77)}
# ouverture de la bouche selon le volume de la voix (relevé sur les vidéos d'origine, corrélation 0,93)
VOLUME = [0, .015, .045, .075, .105, .135, .165, .195, .225, .255, .285, .315, .405]
OUVERT = [4.5, 6.2, 9.5, 14, 15.7, 18.3, 19.2, 21.7, 23.9, 25.7, 27.4, 28.4, 29.1]
GY, GX = np.mgrid[0:H, 0:L].astype(np.float32) + .5


def police(nom, px): return ImageFont.truetype(f'{ICI}Poppins-{nom}.ttf', px * K)


# ---------------------------------------------------------------- son

def dire(voix, texte, debit):
    from piper_tts import SynthesisConfig
    for mot, son in PRONONCE.items(): texte = texte.replace(mot, son)
    x = np.concatenate([c.audio_float_array for c in voix.synthesize(texte, syn_config=SynthesisConfig(length_scale=debit))])
    b = np.flatnonzero(np.abs(x) > .012); x = x[max(0, b[0] - 300):b[-1] + 800]
    return np.interp(np.arange(2 * len(x)) / 2, np.arange(len(x)), x).astype(np.float32)     # 22,05 -> 44,1 kHz, comme la voix d'origine


def parole(voix, cas):
    """voix de la scène (800 images), et pour chaque phrase : première image, dernière image"""
    debit = 1.03
    while True:
        P = [dire(voix, t, debit) for c in cas for t in c[4:6]]; S = sum(map(len, P)) / SR
        if S <= 24.1 or debit < .94: break
        debit = max(.93, debit * 24 / S)
    assert S <= 24.4, f'texte trop long : {S:.1f} s'
    reste = 25.9 - S; pauses = [min(.95, reste * .2), min(.85, reste * .2)]                   # avant la réponse, après la réponse
    x = np.zeros(N * PAR, np.float32); t = int(.3 * SR); T = []
    for i, p in enumerate(P):
        x[t:t + len(p)] = p * GAIN; T.append((t / PAR, (t + len(p)) / PAR)); t += len(p) + int(pauses[i % 2] * SR)
    return x, T, debit


# ---------------------------------------------------------------- dessins fixes

def calque(l, h, dessine):
    im = Image.new('RGBA', (round(l * K), round(h * K))); dessine(im, ImageDraw.Draw(im)); return im.resize((round(l), round(h)), Image.LANCZOS)


def boite(d, x0, y0, x1, y1, r, couleur): d.rounded_rectangle([round(v * K) for v in (x0, y0, x1, y1)], round(r * K), fill=couleur)


def titre(texte, accent):
    """un mot entre astérisques prend la couleur de la vidéo ; renvoie le calque et sa hauteur"""
    f = police('Bold', 56); mots = iter(insecables(texte).split(' ')); vif = False
    lignes = [' '.join(next(mots) for _ in l.split(' ')) for l in pc.coupe(insecables(texte).replace('*', ''), f, 626 * K)]; assert len(lignes) <= 2, texte
    def dessine(im, d):
        nonlocal vif
        for i, l in enumerate(lignes):
            x = 0
            for j, m in enumerate(l.split('*')): vif ^= j > 0; d.text((x, (54 + i * 62) * K), m, font=f, fill=accent if vif else ENCRE, anchor='ls'); x += f.getlength(m)
    return calque(640, 62 * len(lignes) + 18, dessine), 62 * len(lignes)


def insecables(t):
    for p in ':;?!»€': t = t.replace(' ' + p, '\u00a0' + p)
    return t.replace('« ', '«\u00a0')


def pastille(texte, couleur, ton):
    f = police('Bold', 23); m = 24 if ton else 0; l = f.getlength(insecables(texte)) / K + 36 + m
    def dessine(im, d):
        boite(d, 0, 0, l, 40, 20, couleur + (255,)); d.text(((18 + m) * K, 20 * K), insecables(texte), font=f, fill=(255, 255, 255), anchor='lm')
        trait = lambda *p: d.line([(round(x * K), round(y * K)) for x, y in p], fill=(255, 255, 255), width=round(3.2 * K), joint='curve')
        if ton == 'ok': trait((17, 21), (22, 26.5), (32, 14.5))
        if ton == 'non': trait((18.5, 14.5), (30, 26)); trait((30, 14.5), (18.5, 26))
    return calque(l + 1, 41, dessine)


def carte(icone, texte):
    for px in (26, 24.5, 23):
        f = police('SemiBold', px); lignes = pc.coupe(insecables(texte), f, 503 * K)
        if len(lignes) <= 2: break
    assert len(lignes) <= 2, texte
    h = 76 + 33 * len(lignes)
    def dessine(im, d):
        boite(d, 0, 5.3, 626, h + 5.3, 18, (36, 20, 66, 26)); boite(d, 0, 0, 626, h, 18, (255, 255, 255, 255))
        i = Image.open(f'{ICI}icones/{icone}.png').convert('RGBA').resize((66 * K, 66 * K), Image.LANCZOS); im.alpha_composite(i, (20 * K, round((h - 66) / 2 * K)))
        for j, l in enumerate(lignes): d.text((105 * K, (30 + 33 * j) * K), l, font=f, fill=ENCRE, anchor='lm')
    return calque(626, h + 6, dessine), h


def bulle():
    """calque posé en (255, 970)"""
    def dessine(im, d):
        boite(d, 11.7, 13.7, 435.7, 149.7, 24, (36, 20, 66, 26)); boite(d, 11.7, 7, 435.7, 143, 24, ENCRE + (255,)); boite(d, 15, 10.4, 432.3, 139.7, 20.7, (255, 255, 255, 255))
        d.polygon([(round(x * K), round(y * K)) for x, y in ((5, 61.7), (24.5, 49.5), (24.5, 73.8))], fill=ENCRE + (255,))
        d.polygon([(round(x * K), round(y * K)) for x, y in ((9.5, 61.7), (24.5, 53), (24.5, 70.4))], fill=(255, 255, 255, 255))
        d.line([(round(24.5 * K), round(51.5 * K)), (round(24.5 * K), round(72 * K))], fill=(150, 144, 160, 255), width=K)
    return calque(445, 155, dessine)


def sous_titres(texte):
    """découpe une phrase en légendes de deux lignes au plus, de préférence après une ponctuation"""
    f = police('Bold', 29.33); m = insecables(texte).split(' '); B = [(0, [])] + [None] * len(m)
    for j in range(1, len(m) + 1):
        B[j] = min((B[i][0] + (len(t) - 27) ** 2 / 120 + (t[-1] not in ',:;.?!') * 1.5, B[i][1] + [t]) for i in range(j) if B[i] for t in [' '.join(m[i:j])] if len(t) < 44 and len(pc.coupe(t, f, 372 * K)) <= 2)
    def image(t):
        l = pc.coupe(t, f, 372 * K)
        return calque(400, 80, lambda im, d: [d.text((200 * K, (39 + 35.2 * (i - (len(l) - 1) / 2)) * K), x, font=f, fill=ENCRE, anchor='mm') for i, x in enumerate(l)])
    return [(len(t), image(t)) for t in B[-1][1]]


# ---------------------------------------------------------------- image par image

def pose(f, c, x, y, a=1.):
    c = np.asarray(c, np.float32); h, l = c.shape[:2]; z = f[y:y + h, x:x + l]; z += c[:z.shape[0], :z.shape[1], 3:] * (a / 255) * (c[:z.shape[0], :z.shape[1], :3] - z)


def surgit(f, c, x, y, k, d, s0):
    """apparition par agrandissement, avec le léger dépassement d'origine"""
    e = np.clip(k / d, 0, 1); s = s0 + (1 - s0) * (1 + 2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2); l, h = max(1, round(c.width * s)), max(1, round(c.height * s))
    pose(f, c if e == 1 else c.resize((l, h), Image.LANCZOS), round(x + (c.width - l) / 2) if e < 1 else x, round(y + (c.height - h) / 2) if e < 1 else y, min(1, e * 1.7))


def glisse(k, d): return 1 - (1 - np.clip(k / d, 0, 1)) ** 3


def rond(z, x, y, r, couleur):
    """z : lignes Y0 à Y1"""
    a, b, c, d = max(0, int(y - r) - 2 - Y0), max(0, int(y + r) + 3 - Y0), max(0, int(x - r) - 2), max(0, int(x + r) + 3)
    q = z[a:b, c:d]; q += np.clip(r + .5 - np.hypot(GX[Y0:Y1][a:b, c:d] - x, GY[Y0:Y1][a:b, c:d] - y), 0, 1)[..., None] * (np.float32(couleur) - q)


def barre(f, x0, part, accent):
    z = f[116:128, x0 - 3:678].astype(np.float32); x, y = GX[116:128, x0 - 3:678], GY[116:128, x0 - 3:678]; z[:] = CREME
    for x1, c in ((673.3, (227, 215, 203)), (x0 + (673.3 - x0) * part, accent)):
        if x1 - x0 > 1: r = min(4, (x1 - x0) / 2); z += np.clip(4.5 - np.hypot(np.maximum(np.maximum(x0 + r - x, x - x1 + r), 0), y - 122), 0, 1)[..., None] * (np.float32(c) - z)
    f[116:128, x0 - 3:678] = z + .5


def tetes(I):
    """milieu des yeux et inclinaison de la tête sur les images I (lignes 940 à 1140, colonnes 0 à 260)"""
    P = []
    for a in I:
        r, g, b = (a[30:115, 60:215, i].astype(int) for i in range(3)); y, x = np.nonzero((r < 75) & (g < 50) & (b > 45) & (b < 115) & (b - r > 8))
        G = x < x.mean() if len(x) else x; P.append((x[G].mean(), y[G].mean(), x[~G].mean(), y[~G].mean(), len(x)) if len(x) > 30 and G.any() and not G.all() else (np.nan,) * 4 + (0,))
    P = np.array(P); k = np.arange(len(P)); bon = P[:, 4] > .8 * np.median(P[:, 4])          # le reste : clignement, on interpole
    P = np.stack([np.interp(k, k[bon], P[bon, j]) for j in range(4)], 1); g = np.array([1, 2, 3, 2, 1]) / 9
    P = np.stack([np.convolve(np.pad(P[:, j], 2, 'edge'), g, 'valid') for j in range(4)], 1)
    return np.stack([(P[:, 0] + P[:, 2]) / 2 + 60.5, (P[:, 1] + P[:, 3]) / 2 + 970.5, np.arctan2(P[:, 3] - P[:, 1], P[:, 2] - P[:, 0])], 1)


SOUS = (np.arange(4) + .5) / 4 - .5


def bouche(f, tete, h):
    """efface la bouche de l'image et la redessine, ouverte de h pixels"""
    x, y, a = tete; c, s = np.cos(a), np.sin(a); x, y = x + .9 * c - 37.4 * s, y + .9 * s + 37.4 * c; X, Y = int(x) - 28, int(y) - 26
    z = f[Y:Y + 52, X:X + 56].astype(np.float32); dx, dy = GX[Y:Y + 52, X:X + 56] - x, GY[Y:Y + 52, X:X + 56] - y; u, v = dx * c + dy * s, dy * c - dx * s
    m = (z[..., 0] - z[..., 1] > 58) & (z[..., 1] < 168) & (np.abs(u) < 23) & (np.abs(v) < 20)
    for _ in range(2): m[1:] |= m[:-1]; m[:-1] |= m[1:]; m[:, 1:] |= m[:, :-1]; m[:, :-1] |= m[:, 1:]
    z[m] = np.median(z[~m & (np.abs(u) < 22) & (v > -12) & (v < 20)], 0)
    U = u[..., None, None] + SOUS[:, None] * c + SOUS * s; V = v[..., None, None] + SOUS * c - SOUS[:, None] * s
    A, B = np.interp(h, [4, 14, 30], [33, 34, 31]) / 2, h / 2; q = lambda a, b, d=0: (U / a) ** 2 + ((V - d) / b) ** 2 <= 1
    hors, dans = q(A, B), q(A - 1, max(.8, B - 1)); langue = dans & q(np.interp(h, [8, 14, 18, 29], [6, 8, 9, 9.8]), np.interp(h, [8, 14, 18, 22, 29], [1.5, 2.2, 3, 3.6, 5]), np.interp(h, [8, 14, 18, 29], [4, 6.3, 6.6, 6.3])) & (h > 9)
    for masque, couleur in ((hors, (138, 46, 58)), (dans, (160, 41, 75)), (langue, (249, 130, 148))): z += masque.mean((2, 3), dtype=np.float32)[..., None] * (np.float32(couleur) - z)
    f[Y:Y + 52, X:X + 56] = np.clip(z + .5, 0, 255)


def scene(avant, coupe, accent, texte, cas, T, son):
    """les 800 images ajoutées ; avant : les 400 images qui précèdent la coupe, rejouées à l'envers puis à l'endroit.
    Renvoie pour chacune : l'image verticale, l'image pour la version PC (sans disque rose derrière les cartes), l'instant des disques."""
    fixe = calque(police('Bold', 24).getlength('Mise en situation') / K + 30, 47, lambda im, d: (boite(d, 0, 0, im.width / K, 47, 8, accent + (255,)), d.text((15 * K, 23.5 * K), 'Mise en situation', font=police('Bold', 24), fill=(255, 255, 255), anchor='lm')))
    grand, ht = titre(texte, accent); C = [carte(c[0], c[1]) for c in cas]; P = [pastille(c[2], TON.get(c[3], accent), c[3]) for c in cas]; doute = pastille('?', (176, 168, 182), '')
    total = 47 + 10 + ht + 22 + sum(h for _, h in C) + 40; y = round(557 - total / 2); assert y > 195 and y + total < 915, texte
    yt, y = y + 57, y + 79 + ht; Yc = []
    for _, h in C: Yc.append(y); y += h + 20
    B = bulle(); LEG = []                                                                     # légendes : début, calque
    for (a, b), t in zip(T, [t for c in cas for t in c[4:6]]):
        S = sous_titres(t); n = sum(l for l, _ in S); q = a
        for l, im in S: LEG.append((round(q), im)); q += (b - a) * l / n
    tete = tetes([f[940:1140, :260] for f in avant]); r = np.pad(son, (735, 735)); ouvert = np.interp([np.sqrt((r[k * PAR:(k + 1) * PAR] ** 2).mean()) for k in range(N)], VOLUME, OUVERT)
    for k in range(N):
        j = 399 - k if k < 400 else k - 400; t = (coupe - 400 + j) / 30; f = avant[j].copy(); sortie = min(1, (N - .5 - k) / 9); V = []
        for rose in (True, False):
            z = np.empty((Y1 - Y0, L, 3), np.float32); z[:] = CREME; rond(z, 673.3 + 26.667 * np.sin(.35 * t + 2), 433.33 + 24 * np.cos(.30 * t + 1), 152, (254, 218, 140))
            if rose: rond(z, 60 + 26.667 * np.sin(.35 * t), 993.333 + 24 * np.cos(.30 * t), 206.67, ROSE)
            nu = z.copy() if sortie < 1 else None
            if k >= 3: surgit(z, fixe, 47, yt - 57 - Y0, k - 2, 7, .5)
            if k >= 5: e = glisse(k - 4, 14); pose(z, grand, 47, round(yt + 10 * (1 - e)) - Y0, e)
            for i, (c, h) in enumerate(C):
                d = k - round(T[2 * i][0]) + 3
                if d < 1: continue
                e = glisse(d, 14); dx = round(-40 * (1 - e)); pose(z, c, 47 + dx, Yc[i] - Y0, e); q = k - round(T[2 * i + 1][0]) + 1
                if q < 1: pose(z, doute, 152 + dx, Yc[i] + h - 54 - Y0, e)
                else: surgit(z, P[i], 152, Yc[i] + h - 54 - Y0, q, 9, .3)
            if nu is not None: z = nu + sortie * (z - nu)
            V.append(z)
        # bulle : toujours redessinée quand l'image d'origine en a une, et dès la quatrième image
        q = f[1000:1090, 300:660].min(2)
        if 4 <= k < N - 8 or (q > 250).mean() > .3:
            b = f[965:1130].astype(np.float32); pose(b, B, 255, 5); i = max([i for i, (a, _) in enumerate(LEG) if a <= k], default=None)
            if i is not None: pose(b, LEG[i][1], 279, 41, min(1, (k - LEG[i][0] + 1) / 6))
            f[965:1130] = b + .5
        bouche(f, tete[j], ouvert[k]); g = f.copy()
        for v, z in zip((f, g), V): v[Y0:Y1] = np.clip(z + .5, 0, 255)
        yield f, g, t


# ---------------------------------------------------------------- vidéo entière

SORTIE = ['-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=%s', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:v', 'libx264', '-threads', '1']


def ecrire(cible, son, format, *reglages):
    sortie = [x % format if '%s' in x else x for x in SORTIE]
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{L}x{H}', '-r', '30', '-i', '-', '-i', son, '-map', '0:v', '-map', '1:a', '-c:a', 'copy', *sortie, *reglages, '-movflags', '+faststart', cible], stdin=subprocess.PIPE)


def monter(nom, titre_video, donnees, modele, travail):
    coupe, texte, *cas = donnees; t = f'{travail}/{nom}'; source = t + '-origine.mp4'
    with open(source, 'wb') as s: subprocess.run(['git', '-C', ICI, 'show', f'{ORIGINE.get(nom[:2], "061b8a6")}:videos/droit/{nom}.mp4'], stdout=s, check=True)
    from piper_tts import PiperVoice
    x, T, debit = parole(PiperVoice.load(modele), cas)
    a, boucle = (np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', s, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32) for s in (source, ICI + 'musique.flac'))
    c = coupe * PAR; ajout = boucle[np.arange(c - PAR, c + (N + 1) * PAR) % len(boucle)]; ajout[PAR:-PAR] += x
    r = np.linspace(0, 1, PAR, dtype=np.float32); ajout[:PAR] += (1 - r) * (a[c - PAR:c] - ajout[:PAR]); ajout[-PAR:] += r * (a[c:c + PAR] - ajout[-PAR:])   # fondus d'une image
    son = np.concatenate([a[:c - PAR], ajout, a[c + PAR:]])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'aac', '-b:a', '80k', t + '.m4a'], input=son.astype(np.float32).tobytes(), check=True)

    lire = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '1', '-i', source, '-vf', 'scale=flags=accurate_rnd+full_chroma_int,format=rgb24', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    vertical = ecrire(t + '.mp4', t + '.m4a', 'yuv420p', '-preset', 'medium', '-tune', 'animation', '-crf', '26', '-g', '250')
    maitre = ecrire(t + '-maitre.mp4', t + '.m4a', 'yuv444p', '-preset', 'ultrafast', '-crf', '8')          # sert de source à la version PC
    total = N + int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', source], capture_output=True, text=True).stdout)
    avant, instants, n = [], [], 0; x0, accent = reperes(source, coupe)
    def emet(instant, *images):
        for i in images: barre(i, x0, len(instants) / total, accent)
        vertical.stdin.write(images[0].tobytes()); maitre.stdin.write(images[-1].tobytes()); instants.append(instant)
    while len(b := lire.stdout.read(L * H * 3)) == L * H * 3:
        if n == coupe:
            for f, g, instant in scene(avant, coupe, accent, texte, cas, T, x): emet((instant, True), f, g)
            avant.clear()
        f = np.frombuffer(bytearray(b), np.uint8).reshape(H, L, 3)
        if coupe - 400 <= n < coupe: avant.append(f.copy())
        emet((n / 30, False), f); n += 1
    assert lire.wait() == 0 and len(instants) == total, nom
    for p in (vertical, maitre): p.stdin.close(); assert p.wait() == 0, nom
    pc.convertir(t + '-maitre.mp4', titre_video, t + '-pc.mp4', f'{VID}affiches/{nom}-pc.webp', instants.__getitem__)
    for s in ('', '-pc'): shutil.move(f'{t}{s}.mp4', f'{VID}droit/{nom}{s}.mp4')
    for s in ('-origine.mp4', '-maitre.mp4', '.m4a'): os.remove(t + s)
    return nom, len(instants), f'débit {debit:.2f}'


def reperes(source, coupe):
    """bord gauche et couleur de la barre de progression"""
    f = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{coupe / 30:.3f}', '-i', source, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, np.uint8).reshape(H, L, 3).astype(int)
    l = f[121:123].mean(0); pilule = np.flatnonzero(np.abs(l[:640] - ENCRE).max(1) < 30)[-1]; x0 = pilule + 4 + int(np.argmax(np.abs(l[pilule + 4:] - CREME).max(1) > 60))
    c = np.median(l[x0 + 6:x0 + 40], 0); return x0, min(ACCENTS, key=lambda a: np.abs(np.array(a) - c).sum())


if __name__ == '__main__':
    modele, *choix = sys.argv[1:]; D = json.load(open(ICI + 'situations.json', encoding='utf-8')); fiche = ICI + '../site/videos.json'; S = json.load(open(fiche, encoding='utf-8'))
    V = {v['f'][:2]: v for g in S['droit'] for v in g['i']}; travail = tempfile.mkdtemp()
    with ProcessPoolExecutor() as e:
        F = [e.submit(monter, V[n]['f'], V[n]['t'], D[n], os.path.abspath(modele), travail) for n in choix or D]
        for i, x in enumerate(as_completed(F), 1):
            nom, images, debit = x.result(); V[nom[:2]]['d'] = round(images / 30); open(fiche, 'w', encoding='utf-8').write(json.dumps(S, ensure_ascii=False, indent=1))
            print(f'{i}/{len(F)}', nom, images, 'images', debit, flush=True)
