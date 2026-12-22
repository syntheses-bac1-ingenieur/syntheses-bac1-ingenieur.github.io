"""Recense les vidéos présentes : python3 outils/site/manifeste.py <dossier du site>.
Écrit videos/fichiers.json = {nom sans extension: chemin dans /videos/}. Le nom compte, pas le sous-dossier ;
un préfixe « micro- » est accepté. La mise en ligne lance ce script : déposer un .mp4 dans videos/ suffit."""
import json, os, sys

racine = os.path.join(sys.argv[1] if len(sys.argv) > 1 else '.', 'videos')
F = {}
for d, _, noms in os.walk(racine):
    for n in sorted(noms):
        if n.lower().endswith('.mp4') and os.path.getsize(os.path.join(d, n)) > 10000:
            cle = n[:-4].lower()
            if cle.startswith('micro-'):
                cle = cle[6:]
            F[cle] = os.path.relpath(os.path.join(d, n), racine).replace(os.sep, '/')
json.dump(dict(sorted(F.items())), open(os.path.join(racine, 'fichiers.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(F), 'vidéos')
