"""Musique de fond des vidéos de droit, calculée ici (aucun enregistrement, donc aucun droit d'auteur) :
seize mesures à 66 à la minute, nappe et piano électrique feutrés, sans percussion. Boucle parfaite de 58 s.
Pour l'écouter seule : python3 outils/videos/musique.py fond.wav
"""
import sys, wave
import numpy as np

SR, TEMPS = 44100, 60 / 66
N = round(64 * TEMPS * SR)
# deux mesures par accord : basse, puis notes de l'accord (numéros MIDI)
ACCORDS = [(41, (57, 60, 64, 67)), (36, (55, 59, 62, 64)), (38, (57, 60, 65, 69)), (43, (55, 58, 62, 65)),
           (41, (57, 60, 64, 67)), (45, (55, 60, 64, 67)), (46, (57, 60, 62, 65)), (36, (55, 58, 60, 65))]
# mélodie clairsemée : (temps, note)
CHANT = [(2, 72), (5, 76), (11, 74), (13.5, 71), (18, 69), (21, 72), (27, 70), (29, 67), (34, 72), (37, 79), (42, 76), (45, 72), (50, 74), (53.5, 72), (58, 70), (61, 67)]


def note(x, debut, midi, duree, volume, timbre):
    f = 440 * 2 ** ((midi - 69) / 12); n = int(duree * SR); t = np.arange(n) / SR
    if timbre == 'nappe':
        s = sum(np.sin(2 * np.pi * f * k * d * t + k) / k ** 2.2 for k in (1, 2, 3) for d in (.9985, 1.0015)) / 2
        e = np.minimum(1, t / 1.8) * np.minimum(1, (duree - t) / 2.2)
    else:                                                            # piano électrique : l'éclat s'éteint avant la note
        s = np.sin(2 * np.pi * f * t + .9 * np.exp(-t * 3) * np.sin(2 * np.pi * f * t)) + .12 * np.exp(-t * 5) * np.sin(4 * np.pi * f * t)
        e = np.minimum(1, t / .012) * np.exp(-t * 1.1) * np.minimum(1, (duree - t) / .3)
    np.add.at(x, (int(debut * SR) + np.arange(n)) % N, s * e * volume)   # la fin de la boucle déborde sur son début


def boucle():
    """la boucle, en mono, à un niveau efficace de 1"""
    x = np.zeros(N)
    for i, (basse, accord) in enumerate(ACCORDS):
        d = i * 8 * TEMPS; note(x, d, basse, 8 * TEMPS + 2, .26, 'nappe')
        for j, m in enumerate(accord):
            note(x, d, m, 8 * TEMPS + 2, .2, 'nappe'); note(x, d + j * .035, m, 5, .16, 'piano'); note(x, d + (4 + j) * TEMPS, m, 3.5, .1, 'piano')
    for temps, m in CHANT: note(x, temps * TEMPS, m, 4.5, .2, 'piano')
    g = np.random.default_rng(1); n = int(2.2 * SR); r = g.standard_normal(n) * np.exp(-np.arange(n) / SR * 3.2); r /= np.sqrt((r ** 2).sum())
    f = np.fft.rfftfreq(N, 1 / SR); X = np.fft.rfft(x); X = X * (1 + .5 * np.fft.rfft(r, N))                      # réverbération
    X *= (1 / (1 + (f / 2200) ** 4)) * (f ** 2 / (f ** 2 + 60 ** 2))                                             # ni souffle ni grondement
    x = np.fft.irfft(X, N); return (x / np.sqrt((x ** 2).mean())).astype(np.float32)


if __name__ == '__main__':
    with wave.open(sys.argv[1], 'wb') as w: w.setparams((1, 2, SR, 0, 'NONE', '')); w.writeframes((np.clip(boucle() * .1, -1, 1) * 32767).astype('<i2').tobytes())
