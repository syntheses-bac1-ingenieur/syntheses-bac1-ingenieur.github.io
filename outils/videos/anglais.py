"""Version PC (1280 x 720) des vidéos verticales d'anglais : python3 outils/videos/anglais.py [passe futur vocabulaire]
Sans nom : celles qui n'ont pas encore de version PC. Demande ffmpeg, numpy et Pillow ; compter deux à trois minutes par vidéo.

La scène d'origine est une classe en 3D filmée par une caméra qui oscille en 60 secondes, la même dans les trois vidéos.
On la redispose sans rien redessiner de ce qui s'anime : tableau en pleine hauteur à droite, à sa taille d'origine ;
fanions, titre, horloge, personnage et bulle à gauche. Seul ce que la bulle et la tête cachaient (le bas du tableau)
est reconstruit, à partir de sa partie visible. Le son est copié tel quel.
Écrit videos/anglais/<nom>-pc.mp4 et videos/affiches/<nom>-pc.webp ; relancer ensuite outils/build.mjs.
"""
import math, os, subprocess, sys
os.environ['OPENBLAS_NUM_THREADS'] = '1'     # une vidéo par cœur, pas une matrice
from concurrent.futures import ProcessPoolExecutor, as_completed
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ICI = os.path.dirname(os.path.abspath(__file__)) + '/'; VID = ICI + '../../videos/'
TITRES = {'passe': ('Les temps', 'du passé'), 'futur': ('Le futur', 'au test'), 'vocabulaire': ('Le vocabulaire', 'du test')}
W, H, L, HT = 720, 1280, 1280, 720
MUR = np.array([216, 199, 171], np.float32); ENCRE = (47, 42, 58)
DX, DY = 577, -146                           # tableau : de la source à la toile
S, SX, SY = 383 / 440, -8, 337               # personnage et bulle : lignes 840 à 1280 de la source, réduites
# position des éléments à l'instant t : moyenne, puis sinus et cosinus des trois premiers harmoniques (relevé à 0,1 pixel près)
LOI = {'gh': (44.815, -5.397, 4.46, -.399, -.07, .187, .015),        # bord gauche du cadre, ligne 180
       'gb': (52.737, -5.179, 4.255, .418, -.015, .201, .01),        # le même, ligne 830
       'hg': (171.738, .889, 6.724, -.4, -.055, .358, .021),         # bord haut du cadre, colonne 60
       'hd': (172.17, -.764, 6.767, -.302, -.092, -.273, -.021),     # le même, colonne 650
       'fb': (831.45, -.014, -2.642, -.21, .021, -.019, -.01),       # bas de la feuille
       'og': (308.726, -6.254, .72, -.035, .011, -.118, -.02), 'od': (410.279, -6.262, -.771, .142, -.005, -.113, -.024),    # horloge : gauche, droite
       'oh': (57.232, -.019, 8.5, -.679, -.098, .041, -.002), 'ob': (164.091, -.017, 6.823, -.412, -.066, .035, -.013)}      # haut, bas
POMME = ((-10, -2, 0, 2, 4, 6, 10, 14, 18, 22, 24, 26, 28, 36), (781, 741.7, 731.8, 723, 716, 713.6, 713.7, 718.7, 721.2, 722.1, 725.3, 731.9, 741.2, 779),
         (1069, 1085.5, 1089.6, 1093.8, 1097.7, 1100.9, 1103.7, 1103.1, 1101.9, 1103.3, 1105.4, 1108.3, 1111.2, 1123))       # instant, centre : plus proche de la caméra, elle bouge davantage
ROUGE = ((-1, -.8, -.5, -.2, .2, .5, .8, 1), (205, 232, 235, 238, 232, 222, 180, 90), (18, 22, 34, 48, 40, 12, 2, 2), (30, 38, 42, 50, 45, 30, 16, 6))                                               # sa couleur, de haut en bas
LARGE = 621.5                                # largeur du cadre en bas
LUM = np.array([.299, .587, .114], np.float32)
rampe = lambda x: np.clip(x, 0, 1)


def loi(n, t):
    k = LOI[n]; w = t * math.tau / 60
    return k[0] + sum(k[2 * i - 1] * math.sin(i * w) + k[2 * i] * math.cos(i * w) for i in (1, 2, 3))


def lueur(x, y): return 15 * np.exp(-((x + 30) ** 2 + (y - 250) ** 2) / (2 * 150 ** 2))      # la lampe, hors champ à gauche


def arrondi(w, h, boite, rayon):
    """masque lissé d'un rectangle aux coins arrondis"""
    m = Image.new('L', (w * 4, h * 4)); ImageDraw.Draw(m).rounded_rectangle([round(4 * v) for v in boite], rayon * 4, fill=255)
    return np.array(m.resize((w, h), Image.BOX), np.float32) / 255


def pose(c, y, x, s, a):
    """s sur c avec l'opacité a, le coin haut gauche en (x, y)"""
    z = c[y:y + s.shape[0], x:x + s.shape[1]]; z[:] = (z + a[..., None] * (s - z) + .5).astype(np.uint8)


def images(source, *avant, vf='format=rgb24', h=H):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '1', *avant, '-i', source, '-vf', vf, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(W * h * 3)
        if len(b) < W * h * 3: break
        yield np.frombuffer(b, np.uint8).reshape(h, W, 3)
    p.stdout.close(); assert p.wait() == 0, source


def tablette(source):
    """bas du tableau en entier (cadre, feutres, rebord), ligne 0 = bas de la feuille, colonne 6 = bord gauche du cadre"""
    P = []; pas = 2.
    for n, f in enumerate(images(source, vf=f'fps=1/{pas:g}:round=near,crop={W}:80:0:810,format=rgb24', h=80)):
        t = n * pas; f = f.astype(np.float32); y = f @ LUM; r, v, b = f[..., 0], f[..., 1], f[..., 2]
        f = np.where(((y < 80) & (r > b + 8) & (r < 110) & (v > .35 * r) & (np.arange(80)[:, None] > 30))[..., None], np.nan, f)      # les cheveux passent devant
        yy, xx = loi('fb', t) - 810, loi('gb', t) - 6; i, j = int(yy), int(xx); a, e = yy - i, xx - j; z = f[i:i + 37, j:j + 283]
        P.append((1 - a) * ((1 - e) * z[:36, :282] + e * z[:36, 1:]) + a * ((1 - e) * z[1:, :282] + e * z[1:, 1:]))
    s = np.nanmedian(np.stack(P), 0); pro = s[:, 240:278].mean(1); pro[32:] = pro[31]                    # coupe propre, entre les feutres et la bulle
    T = np.repeat(pro[:, None], int(LARGE) + 14, 1); a = rampe(np.minimum(np.arange(48, 250) - 48, 249 - np.arange(48, 250)) / 11)[None, :, None]
    T[:19, 48:250] += a * (s[:19, 48:250] - T[:19, 48:250])                                              # les feutres, raccordés en douceur
    return T


class Decor:
    def __init__(d, source, titre):
        yy, xx = np.mgrid[0:HT, 0:L].astype(np.float32); d.tab = tablette(source)
        g, p = (ImageFont.truetype(f'{ICI}FiraSans-{n}.woff', k) for n, k in (('Bold', 56), ('SemiBold', 20)))
        m = MUR + lueur(xx, yy)[..., None]; m += .8 * arrondi(L, HT, (38, 128, 64 + p.getlength('Anglais B2'), 160), 16)[..., None] * (255 - m)
        im = Image.fromarray((m + .5).astype(np.uint8)); q = ImageDraw.Draw(im); q.text((51, 144), 'Anglais B2', font=p, fill=(59, 59, 69), anchor='lm')
        for i, t in enumerate(titre): q.text((37, 217 + 58 * i), t, font=g, fill=ENCRE, anchor='ls')
        d.fond = np.array(im); yy, xx = np.mgrid[0:66, 0:W].astype(np.float32)
        d.mur = MUR + lueur(xx * S + SX, yy * S + SY)[..., None]                                          # le même mur, dans la géométrie de la source
        d.bulle = arrondi(W, 66, (337, 2.25, 702, 263), 24)
        d.X, d.Y = np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)

    def compose(d, f, t):
        c = d.fond.copy(); p = {k: loi(k, t) for k in LOI}
        # fanions : la guirlande de droite, et son reflet
        s = f[24:136, 414:706].astype(np.float32); a = rampe((np.abs(s - MUR).max(2) - 10) / 30); a[:math.ceil(p['oh'] - 19) - 24] = 0     # au-dessus : le plafond
        a *= rampe(d.X[414:706] - p['od'] - 10) * rampe(p['od'] + 291 - d.X[414:706]); pose(c, 4, 297, s, a); pose(c, 4, 18, s[:, ::-1], a[:, ::-1])
        # horloge
        x0, x1, y0, y1 = int(p['og']) - 5, int(p['od']) + 7, int(p['oh']) - 5, min(int(p['ob']) + 7, int(p['hg']) - 2); s = f[y0:y1, x0:x1].astype(np.float32)
        rx, ry = (p['od'] - p['og']) / 2, (p['ob'] - p['oh']) / 2; q = np.hypot((d.X[x0:x1] - p['og'] - rx) / rx, (d.Y[y0:y1, None] - p['oh'] - ry) / ry)
        a = np.maximum(rampe((1 - q) * rx + .5), rampe((np.abs(s - MUR).max(2) - 14) / 30) * (q < 1.12)); a[:max(0, 52 - y0), :max(0, 331 - x0)] *= q[:max(0, 52 - y0), :max(0, 331 - x0)] < 1.01     # l'étiquette du titre est juste à côté
        pose(c, y0 + 86, x0 + 180, s, a)
        # personnage et bulle : au-dessus du panneau de bois, seuls restent la plante, la tête et la bulle ; la tablette et son ombre laissent la place au mur
        g = f[840:1280].copy(); s = g[:66].astype(np.float32); r, v, b = s[..., 0], s[..., 1], s[..., 2]; y = s @ LUM
        m = np.maximum(np.maximum(rampe(((r - b) / (r + v + b + 1) - .13) / .1), rampe((v - np.maximum(r, b) - 6) / 14)), rampe((140 - y) / 20))
        n = math.ceil(p['fb'] + 34.5) - 840; k = m[:n]; k[:] = 0                                          # jusqu'ici, la tablette et ses feutres : seuls comptent un vert ou un brun qui continuent plus bas
        for z, q in ((slice(0, 64), rampe((v - r - 6) / 14)), (slice(50, 250), rampe((88 - y) / 22) * (r > b + 6) * (r < 110) * (v > .35 * r))):
            k[:, z] = np.maximum(k[:, z], np.minimum(np.minimum(q[:n, z], q[3:n + 3, z]), q[6:n + 6, z]))
        m[:40, 330:] = 0; m = np.maximum(m, d.bulle)
        g[:66] = (d.mur + m[..., None] * (s - d.mur) + .5).astype(np.uint8)
        # l'image d'origine s'arrête 20 pixels trop tôt : le meuble est prolongé par reflet, la pomme complétée
        g = np.concatenate([g, np.pad(g[:, -14:], ((0, 0), (0, 24), (0, 0)), 'symmetric')[:, 14:]], 1); u = (t + 10) % 60 - 10; x, y = np.interp(u, *POMME[:2]), np.interp(u, POMME[0], POMME[2]) - 840
        z = g[200:320, W:]; h = 32.65 * np.sqrt(np.maximum(0, 1 - ((np.arange(W, W + 24) - x) / 30.2) ** 2)); v = np.arange(200, 320)[:, None] - y
        a = rampe(h - np.abs(v) + .5) * (h > 0) * np.where(np.abs(v) < h[0], (np.arange(24) + 1) / 5, 1).clip(0, 1); b = np.stack([np.interp(v / np.maximum(h, 1), ROUGE[0], k) for k in ROUGE[1:]], -1); z[:] = (z + a[..., None] * (b - z) + .5).astype(np.uint8)
        z = np.asarray(Image.fromarray(g).resize((round((W + 24) * S), HT - SY), Image.LANCZOS))[:, -SX:]; c[SY:, :z.shape[1]] = z
        # tableau : bord gauche net, ombre légère sur ce qui passe derrière
        x0 = 34; z = f[-DY:HT - DY, x0:L - DX].astype(np.float32); X, Y = d.X[x0:L - DX], d.Y[-DY:HT - DY, None]
        bord = p['gh'] + (p['gb'] - p['gh']) * (Y - 180) / 650; haut = p['hg'] + (p['hd'] - p['hg']) * (X - 60) / 590
        k = c[:, x0 + DX - 24:x0 + DX + 30]; e = bord - np.arange(x0 - 24, x0 + 30, dtype=np.float32); k[:] = (k * (1 - .26 * np.exp(-np.maximum(e, 0) / 8) * (e > -1) * rampe((Y - haut[:54]) / 14))[..., None]).astype(np.uint8)
        # bas du tableau, caché par la bulle et la tête
        fb = p['fb']; i0 = math.ceil(fb + 1.5) + DY; v = np.arange(i0, HT) - DY - fb; u = X - p['gb'] + 6; T = d.tab
        iv = np.minimum(v.astype(int), 34); ev = np.where(v < 34, v - iv, 0)[:, None, None]; iu = np.clip(np.floor(u).astype(int), 0, T.shape[1] - 2); eu = (u - iu).clip(0, 1)[None, :, None]
        T = (1 - ev) * ((1 - eu) * T[iv][:, iu] + eu * T[iv][:, iu + 1]) + ev * ((1 - eu) * T[iv + 1][:, iu] + eu * T[iv + 1][:, iu + 1])
        saillie = np.where(v >= 16.5, 2.5, 0)[:, None]; droite = X[None] - p['gb'] - LARGE - saillie
        z[i0:] = np.where((droite > 1)[..., None], z[i0 - 2], T + rampe(droite)[..., None] * (z[i0 - 2] - T))
        bord[i0:] -= saillie; pose(c, 0, x0 + DX, z, rampe(X - bord - .1) * rampe(Y - haut + .5))
        # progression
        r = f[3].astype(np.int16); s = r.max(1) - r.min(1) > 60; n = int(s.sum())
        if n > 2: c[:7, :round(n * L / 718)] = np.median(f[3][s], 0)
        return c


def convertir(nom):
    source = f'{VID}anglais/{nom}.mp4'; d = Decor(source, TITRES[nom]); n = 0
    x = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{L}x{HT}', '-r', '30', '-i', '-', '-i', source, '-map', '0:v', '-map', '1:a', '-c:a', 'copy',
                          '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                          '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-crf', '27', '-g', '250', '-movflags', '+faststart', f'{VID}anglais/{nom}-pc.mp4'], stdin=subprocess.PIPE)
    for f in images(source):
        c = d.compose(f, n / 30); x.stdin.write(c.tobytes())
        if n == 1500: vue = c
        n += 1
    x.stdin.close(); assert x.wait() == 0, nom
    Image.fromarray(vue).resize((960, 540), Image.LANCZOS).save(f'{VID}affiches/{nom}-pc.webp', 'WEBP', quality=82, method=6)   # en dernier : sa présence dit que la vidéo est finie
    return nom, n


if __name__ == '__main__':
    F = [n for n in TITRES if n in sys.argv[1:] or len(sys.argv) == 1 and not os.path.exists(f'{VID}affiches/{n}-pc.webp')]
    with ProcessPoolExecutor() as e:
        for x in as_completed([e.submit(convertir, n) for n in F]): print(*x.result(), 'images', flush=True)
