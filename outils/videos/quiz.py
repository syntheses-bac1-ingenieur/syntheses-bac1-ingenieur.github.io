"""Change la place de la bonne réponse dans le quiz des vidéos de droit (elle était en B dans 61 vidéos sur 74) :
    python3 outils/videos/quiz.py <voix fr_FR-siwis-medium.onnx> [numéros…]
Sans numéro : toutes les vidéos de quiz.json. À lancer après habillage.py ou situations.py ; même voix et mêmes outils que situations.py.

quiz.json — numéro : [nouvelle lettre, début de la phrase du choix A, [choix dans l'ancien ordre, le bon au milieu], suite de « Réponse B ! » dans la bulle,
[début et fin de la lecture des choix, gong, reprise de la voix après « Réponse B ! » (comptée depuis le gong)]] ; secondes de la vidéo d'avant l'habillage.
Le bon choix échange sa place avec A ou C. Sont refaits : l'ordre des cartes et leurs lettres, la lecture des choix, la bouche, les sous-titres.
« Réponse A ! » et « Réponse C ! », gong compris, viennent des vidéos 07 et 02. Le reste de la vidéo et sa durée ne changent pas.
Une seule exécution à la fois.
"""
import json, os, subprocess, sys, tempfile
import habillage as h
import situations as s
import numpy as np
from concurrent.futures import ProcessPoolExecutor, as_completed

MODELE = {'A': ('07-preuve-libre-ou-reglementee', 108.116, 1.29), 'C': ('02-ordre-public-imperatif-suppletif', 84.684, 1.36)}     # vidéo, gong, fin de la lettre
SR, PAR = h.SR, h.SR // 30
X0, X1, B0, B1 = 279, 680, 988, 1102     # intérieur de la bulle


def origine(nom, travail):
    """vidéo verticale d'avant l'habillage"""
    c = f'{travail}/{nom}-{os.getpid()}-origine.mp4'
    with open(c, 'wb') as f: subprocess.run(['git', '-C', h.ICI, 'show', f'{h.ORIGINE}:videos/droit/{nom}.mp4'], stdout=f, check=True)
    return c


def parole(source):
    a = h.lire(source); b = h.lire(h.ICI + 'musique.flac'); return a - b[np.arange(len(a)) % len(b)]


def force(x): x = x[:len(x) // 2205 * 2205].reshape(-1, 2205); return np.quantile(np.sqrt((x ** 2).mean(1)), .7)


def fondu(x, i, y, n=882):
    """pose y dans x à partir de i, avec un fondu de 20 ms à chaque bout"""
    r = np.ones(len(y), np.float32); r[:n] = np.linspace(0, 1, n); r[-n:] = np.linspace(1, 0, n); x[i:i + len(y)] += r * (y - x[i:i + len(y)])


class Quiz:
    def __init__(self, source, donnees, coupure, modele, travail):
        self.lettre, debut, choix, suite, (self.t0, self.t1, self.gong, self.reprise) = donnees
        self.ordre = [1, 0, 2] if self.lettre == 'A' else [0, 2, 1]; choix = [choix[i] for i in self.ordre]
        sep = ', ' if choix[0].endswith('?') else ' : '; P = [l + sep + c for l, c in zip('ABC', choix)]
        self.phrases = [f'{debut} {P[0]}'] + P[1:] if debut.endswith(':') else [debut] * bool(debut) + P
        self.travail = travail; self.dit(modele); self.lit(source, coupure)
        # sous-titres : première image, calque
        self.legendes = []
        for (a, b), t in zip(self.T, self.phrases):
            S = s.sous_titres(t); n = sum(l for l, _ in S); q = a
            for l, im in S: self.legendes.append((round(q * 30), im)); q += (b - a) * l / n
        self.legendes[0] = (self.nb, self.legendes[0][1]); self.legendes.append((round(self.t1 * 30) + 1, s.legende(s.insecables('Trois secondes !'))))
        self.reponse = s.legende(s.insecables(f'Réponse {self.lettre} ! {suite}'))

    # ------------------------------------------------------------ son

    def dit(self, modele):
        """lecture des choix dans le nouvel ordre, de la même durée que l'ancienne"""
        from piper_tts import PiperVoice
        voix = PiperVoice.load(modele); duree = self.t1 - self.t0; k = len(self.phrases); debit = 1.; but = duree - .07 * k - .03; essais = []
        for _ in range(7):
            P = [s.dire(voix, t.replace('des res ', 'des rèss '), debit) for t in self.phrases]; S = sum(map(len, P)) / SR; essais.append((abs(S - but), debit, P)); debit = min(1.08, debit * (1 + .8 * (but / S - 1)))
            if essais[-1][0] < .06 or essais[-1][1] == debit: break
        _, self.debit, P = min(essais, key=lambda e: e[0]); pause = (duree - .03 - sum(map(len, P)) / SR) / k; assert .03 < pause < .55, f'pause {pause:.2f} s'
        self.x = np.zeros(round(duree * SR), np.float32); t = .03; self.T = []
        for p in P: i = int(t * SR); self.x[i:i + len(p)] = p; self.T.append((self.t0 + t, self.t0 + t + len(p) / SR)); t += len(p) / SR + pause

    def voix(self, v):
        v = v.copy(); i = int(self.t0 * SR); self.x *= force(v[i:i + len(self.x)]) / force(self.x); fondu(v, i, self.x)
        nom, gong, fin = MODELE[self.lettre]; c = origine(nom, self.travail); m = parole(c); os.remove(c)
        d = int((fin + .1) * SR); y = m[int(gong * SR) - int(.1 * SR):][:d]; j = int(self.gong * SR) - int(.1 * SR); reprise = j + int((max(self.reprise, fin) + .1) * SR)
        v[j + d:reprise] = 0; fondu(v, j, y); n = 882; v[reprise:reprise + n] *= np.linspace(0, 1, n, dtype=np.float32); return v

    # ------------------------------------------------------------ repères dans l'image

    def lit(self, source, coupure):
        fond = h.Fond(h.SCENE); a = int(self.t0 * 30) - 270; self.stable = int(self.gong * 30) - 20; fin = int(self.gong * 30) + 130; age = lambda n: h.instant(n, coupure)
        def images(a, b):
            p = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '1', '-i', source, '-vf', f'trim=start_frame={a}:end_frame={b},scale=flags=accurate_rnd+full_chroma_int,format=rgb24', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
            for n in range(a, b): yield n, np.frombuffer(p.stdout.read(h.W * h.H * 3), np.uint8).reshape(h.H, h.W, 3)
            p.stdout.close(); p.wait()
        f = next(images(self.stable, self.stable + 1))[1]; self.fixe = F = fond(f, h.Y0, h.Y1, h.W, age(self.stable))
        # les trois cartes : blanches à gauche de la pastille
        k = np.flatnonzero((F[:, 50:58].min(2) > 247).mean(1) > .7); C = [(c[0], c[-1] + 1) for c in np.split(k, np.flatnonzero(np.diff(k) > 1) + 1) if len(c) > 25]; assert len(C) == 3, C
        # bords d'après les pastilles, au milieu des cartes : l'ombre et la compression rendent les bords incertains de quelques pixels
        P = [(k[0] + k[-1]) / 2 + p + 6 for p, q in C for k in [np.flatnonzero(F[p + 6:q - 6, 70:95].mean(2).min(1) < 90)]]; M = [y - p for y, (p, _) in zip(P, C)]
        M = [max(b for b in M if abs(a - b) < 9) for a in M]; C = [(round(y - a), round(y + a)) for y, a in zip(P, M)]
        self.cartes = C; e = [C[1][0] - C[0][1], C[2][0] - C[1][1]]; assert abs(e[0] - e[1]) <= 3, e; self.m = min(e) // 2
        self.haut = [C[0][0]]
        for i in self.ordre[:2]: self.haut.append(self.haut[-1] + C[i][1] - C[i][0] + round(sum(e) / 2))
        self.haut[2] = C[2][1] - (C[self.ordre[2]][1] - C[self.ordre[2]][0])
        # pastilles : centre, rayon, et dessin des lettres
        y = (C[0][0] + C[0][1]) // 2; k = np.flatnonzero(F[y - 12:y + 13, 58:140].mean(2).min(0) < 90) + 58; k = np.split(k, np.flatnonzero(np.diff(k) > 4) + 1)[0]; self.r = (k[-1] - k[0] + 1) / 2; self.cx = (k[0] + k[-1]) / 2
        q = np.arange(-24, 25); self.d = np.hypot(q[:, None], q); self.glyphes = []
        for c in C: z = self.bloc(F, (c[0] + c[1] - 1) / 2, self.cx); self.glyphes.append(np.where(self.d < .7 * self.r, np.clip((z.mean(2) - 42) / 213, 0, 1), 0))
        # première image de chaque carte, têtes pendant la lecture, changements de sous-titre
        vu, self.noir, tetes, self.n0, self.n1 = [], {}, [], round(self.t0 * 30), round(self.t1 * 30)
        for n, f in images(a, fin):
            self.noir[n] = int((f[1000:1095, 290:670].max(2) < 130).sum()) if h.bulle(f) else -1
            if n < self.stable: vu.append([np.abs(fond(f, h.Y0 + (p + q) // 2 - 6, h.Y0 + (p + q) // 2 + 6, 200, age(n)).astype(int) - h.SCENE)[:, 50:].mean() > 3 for p, q in C])
            if self.n0 <= n < self.n1: tetes.append(f[940:1140, :260].copy())
        vu = np.array(vu); self.entree = [a + int(np.flatnonzero(~vu[:, i])[-1]) + 1 for i in range(3)]; assert all(a < n < self.stable - 10 for n in self.entree), self.entree
        for i in 1, 2: self.entree[i] = min(self.entree[i], round(self.T[i - 3][0] * 30))
        self.tetes = s.tetes(tetes); r = np.pad(self.x * 1., (PAR, PAR)); self.fini = False
        self.vide = [n for n in self.noir if n - 1 in self.noir and 0 <= self.noir[n] < .35 * self.noir[n - 1] and self.noir[n - 1] > 150]          # le texte précédent vient de disparaître
        self.nb = max([n for n in self.vide if self.n0 - 10 <= n <= self.n0 + 4], default=self.n0)
        g = self.gong * 30; self.ns = min([n for n in self.vide if n > g + 42], default=None); assert self.ns, 'sous-titre après « Réponse »'

    def bloc(self, im, y, x): y, x = int(round(y)), int(round(x)); return im[y - 24:y + 25, x - 24:x + 25].astype(np.float32)

    # ------------------------------------------------------------ retouches, image par image

    def avant(self, f, n):
        """sur l'image d'origine : bouche et sous-titres"""
        if self.n0 <= n < self.n1:
            i = (n - self.n0) * PAR; v = self.x[max(0, i - 735):i + 735]; s.bouche(f, self.tetes[n - self.n0], np.interp(np.sqrt((v ** 2).mean()) if len(v) else 0, s.VOLUME, s.OUVERT))
        g = int(self.gong * 30)
        if self.nb <= n < g - 60: L = self.legendes
        elif g <= n < self.ns: self.debut = getattr(self, 'debut', None) or (n if h.bulle(f) else None); L = [(self.debut, self.reponse)] if self.debut else []
        else: return
        if L and h.bulle(f):
            a, im = max((l for l in L if l[0] <= n), key=lambda l: l[0]); z = f[B0:B1, X0:X1].astype(np.float32); z[:] = 255; s.pose(z, im, 0, 1006 - B0, min(1, (n - a + 1) / 6)); f[B0:B1, X0:X1] = z + .5

    def rangs(self, haut, n):
        """sur l'image habillée : cartes dans le nouvel ordre"""
        if self.fini or n < self.entree[0]: return
        C, m = self.cartes, self.m; src = self.fixe if n < self.stable else haut; z = np.empty((C[2][1] + (m if n >= self.stable else 24) - C[0][0] + m, h.W, 3), np.float32); z[:] = h.SCENE; o = C[0][0] - m
        if n > self.gong * 30 + 40:
            b = self.bloc(haut, sum(C[1]) / 2, self.cx)[self.d < self.r - 3]
            if np.abs(b.mean(0) - h.SCENE).max() < 12: self.fini = True; return
        for p, i in enumerate(self.ordre):
            b = src[C[i][0] - m:C[i][1] + m].astype(np.float32)
            if p != i: self.ecrit(b, p)
            y = self.haut[p] - m - o; e = 1. if n >= self.stable else float(s.glisse(n - self.entree[p] + 1, 14)); d = round(40 * (1 - e))
            if e > 0: q = z[y:y + len(b), :h.W - d]; q += e * (b[:, d:] - q)
        haut[o:o + len(z)] = z + .5

    def ecrit(self, b, p):
        """met la lettre de la place p dans la pastille de la carte b, à sa couleur du moment"""
        y = (len(b) - 1) / 2; r = self.r; x0 = int(self.cx - r - 13); c = b[int(y - .4 * r):int(y + .4 * r) + 1, x0:int(self.cx + r + 8)].mean((0, 2)); bas = np.quantile(c, .1)
        if c.max() - bas < 6: return
        k = np.flatnonzero(c < (c.max() + bas) / 2); k = max(np.split(k, np.flatnonzero(np.diff(k) > r) + 1), key=len); k = [i for i in k if np.isin([i - 1, i - 2, i - 3, i - 4], k).all() or np.isin([i + 1, i + 2, i + 3, i + 4], k).all()]     # sans le bord de la carte
        if not k: return
        x = x0 + (k[0] + k[-1]) / 2; y, x = int(round(y)), int(round(x)); z = b[y - 24:y + 25, x - 24:x + 25]; d = self.d[:len(z)]
        fond = np.median(z[(d > .74 * r) & (d < r - 2.5)], 0); t = z[d < .6 * r]; clair = t[np.argsort(t.mean(1))[-6:]].mean(0); q = d < .74 * r
        z[q] = (fond + self.glyphes[p][:len(z), :, None] * (clair - fond))[q]


def une(v, donnees, coupure, modele, travail):
    """seul le passage du quiz est réencodé, d'une image-clé à une autre ; le reste de l'image est recopié tel quel, la piste son est refaite"""
    nom = v['f']; t = f'{travail}/{nom}'; source = origine(nom, travail); q = Quiz(source, donnees, coupure, modele, travail); F = [f'{h.VID}droit/{nom}{x}.mp4' for x in ('', '-pc')]; ips = 30 * h.ALLURE
    lance = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True); mesure = lambda f, *a: subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', *a, '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout.split()
    total = [int(mesure(f, '-show_entries', 'stream=nb_frames')[0]) for f in F]; assert total[0] == total[1]; total = total[0]
    cles = [[round(float(x.strip(',')) * ips) for x in mesure(f, '-skip_frame', 'nokey', '-show_entries', 'frame=pts_time')] for f in F]
    a = [max(k for k in K if k < min(q.entree[0], q.nb)) for K in cles]; b = [None, None]; S = [h.ecrire(f'{t}-{i}-b.mp4', l, k, None, crf) for i, (l, k, crf) in enumerate(((h.W, h.H, 26), (1280, 720, 28)))]
    for n, I in h.images(source, v, coupure, q, max(0, min(a) - 40)):       # 40 images d'élan pour la toge, qui suit la respiration
        for i in 0, 1:
            if b[i] is None and q.fini and n in cles[i]: b[i] = n
            if n >= a[i] and b[i] is None: S[i].stdin.write(I[i].tobytes())
        if None not in b: break
    for s_ in S: s_.stdin.close(); assert s_.wait() == 0, nom
    h.son(source, t + '.m4a', total, q.voix)
    for i, f in enumerate(F):
        lance('-i', f, '-map', '0:v', '-c', 'copy', '-frames:v', str(a[i]), f'{t}-{i}-a.mp4'); morceaux = 'ab'
        if b[i]: lance('-ss', f'{b[i] / ips + .004:.5f}', '-i', f, '-map', '0:v', '-c', 'copy', '-avoid_negative_ts', 'make_zero', f'{t}-{i}-c.mp4'); morceaux += 'c'
        with open(f'{t}-{i}.txt', 'w') as l: l.writelines(f"file '{os.path.abspath(t)}-{i}-{m}.mp4'\nduration {d / ips:.6f}\n" for m, d in zip(morceaux, (a[i], (b[i] or total) - a[i], total - (b[i] or total))))
        lance('-f', 'concat', '-safe', '0', '-i', f'{t}-{i}.txt', '-i', t + '.m4a', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-video_track_timescale', '13800', '-movflags', '+faststart', f'{t}-{i}.mp4')
        p = sorted(float(x.strip(',')) for x in mesure(f'{t}-{i}.mp4', '-show_entries', 'packet=pts_time')); assert len(p) == total and np.abs(np.diff(p) - 1 / ips).max() < .002, f'{nom} : {len(p)} images sur {total}'
    for i, f in enumerate(F): os.replace(f'{t}-{i}.mp4', f)
    os.remove(source); return nom, f'images {a} à {b} sur {total}', f'débit {q.debit:.2f}'


if __name__ == '__main__':
    modele, *choix = sys.argv[1:]; Q, D = (json.load(open(h.ICI + f, encoding='utf-8')) for f in ('quiz.json', 'situations.json')); V = {v['f'][:2]: v for g in json.load(open(h.FICHE, encoding='utf-8'))['droit'] for v in g['i']}
    with tempfile.TemporaryDirectory(dir=h.ICI + '../..', prefix='.habillage-') as travail, ProcessPoolExecutor() as e:
        F = [e.submit(une, V[n], Q[n], D[n][0] if n in D else None, os.path.abspath(modele), travail) for n in choix or Q]
        for i, x in enumerate(as_completed(F), 1): print(f'{i}/{len(F)}', *x.result(), flush=True)
