"""Copie les messages des visiteurs (« issues » du dépôt) : python3 outils/site/messages.py <dossier du site>.
Écrit commentaires/messages.json. La mise en ligne lance ce script, et chaque message relance la mise en ligne :
la page lit ce fichier au lieu d'interroger GitHub, qui refuse les visites au-delà de 60 demandes par heure et par réseau."""
import json, os, subprocess, sys, time


def lire(chemin):
    for _ in range(3):
        r = subprocess.run(['gh', 'api', '--paginate', '--slurp', f'repos/{os.environ["GITHUB_REPOSITORY"]}/{chemin}&per_page=100'], capture_output=True, text=True)
        if r.returncode == 0:
            return [x for page in json.loads(r.stdout) for x in page]
        if 'HTTP 410' in r.stderr:  # messages désactivés dans les réglages du dépôt
            return []
        time.sleep(20)
    sys.exit(r.stderr)  # mieux vaut garder l'ancien site en ligne que publier sans les messages


LONG = 3000  # GitHub accepte 64 000 caractères : un seul message remplirait la page


def garder(x, *champs):
    corps = x['body'] and x['body'].strip()
    if corps and len(corps) > LONG:
        corps = corps[:LONG].rstrip() + '…\n\n[Message coupé : la suite se lit sur GitHub.]'
    return {'user': x['user'] and {'login': x['user']['login']}, 'body': corps, **{c: x[c] for c in ('author_association', 'created_at', *champs)}}


def assembler(sujets, reponses):
    sujets = [s for s in sujets if 'pull_request' not in s and s.get('state_reason') != 'not_planned']  # « not planned » : message écarté
    return [{**garder(s, 'title', 'state', 'html_url'), 'R': [garder(r) for r in reponses if r['issue_url'] == s['url']]} for s in sujets]


if __name__ == '__main__':
    M = assembler(lire('issues?state=all'), lire('issues/comments?sort=created&direction=asc'))
    json.dump(M, open(os.path.join(sys.argv[1], 'commentaires/messages.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(M), 'messages')
