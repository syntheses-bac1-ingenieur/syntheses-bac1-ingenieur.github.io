# Essai de la copie des messages : python3 outils/essais/messages.py
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../site'))
from messages import assembler

def x(n, **k):
    return {'user': {'login': 'a', 'id': 1}, 'author_association': 'NONE', 'created_at': '2026-01-01T00:00:00Z', 'body': 'texte', 'title': f't{n}', 'state': 'open', 'html_url': f'h{n}', 'url': f'u{n}', **k}

M = assembler([x(3, body=None), x(2, pull_request={}), x(1, user=None, body='<b>é</b>'), x(0, state='closed', state_reason='not_planned')], [x(8, issue_url='u1', body='première'), x(9, issue_url='u2'), x(10, issue_url='u1', body='seconde')])
assert [m['title'] for m in M] == ['t3', 't1'], 'ni une demande de fusion ni un message écarté'
assert [r['body'] for r in M[1]['R']] == ['première', 'seconde'] and M[0]['R'] == [], 'réponses rangées sous leur message, dans l’ordre'
assert M[1]['user'] is None and M[1]['body'] == '<b>é</b>' and M[0]['user'] == {'login': 'a'}, 'compte supprimé, texte intact, rien de plus que le pseudo'
for n in (3000, 3001):
    corps = assembler([x(1, body='a' * n)], [])[0]['body']
    assert corps.startswith('a' * 3000) and ('Message coupé' in corps) == (n > 3000) and len(corps) < 3100, 'un message trop long est coupé, pas les autres'
print('messages : tout est bon')
