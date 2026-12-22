"""Prépare la lecture sans connexion de l'application installée : python3 outils/site/horsligne.py <dossier du site>.
Écrit sw.js à la racine du site : outils/script/sw.js, complété par la liste des fichiers et leur empreinte.
Les vidéos, leurs affiches, l'image de partage et les messages des visiteurs n'y sont pas : ils demandent une connexion."""
import base64, hashlib, json, os, sys

racine, F = sys.argv[1], {}
for d, _, noms in os.walk(racine):
    for n in noms:
        f = os.path.join(d, n)
        u = '/' + os.path.relpath(f, racine).replace(os.sep, '/')
        if not u.endswith(('.html', '.css', '.js', '.json', '.woff2', '.webp', '.jpg')) or u.startswith('/videos/affiches/') or u in ('/404.html', '/sw.js', '/commentaires/messages.json'):
            continue
        F[u.removesuffix('index.html')] = 'sha256-' + base64.b64encode(hashlib.sha256(open(f, 'rb').read()).digest()).decode()
modele = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../script/sw.js'), encoding='utf-8').read()
assert modele.count('FICHIERS = {};') == 1 and '/' in F
open(os.path.join(racine, 'sw.js'), 'w', encoding='utf-8').write(modele.replace('FICHIERS = {};', 'FICHIERS = ' + json.dumps(dict(sorted(F.items())), ensure_ascii=False, separators=(',', ':')) + ';'))
print(len(F), 'fichiers lisibles sans connexion')
