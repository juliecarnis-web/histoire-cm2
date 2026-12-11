#!/usr/bin/env python3
"""Contrôle au TNI (1920 × 1080) de TOUTES les questions du QCM, une par une, en mode « En classe » QCM :
la question, puis la réponse avec l'explication, sans aucun défilement (ni de la page, ni de la zone de la question),
rien sous le bas de l'écran, et un texte d'au moins 16 px (lettres A, B, C, D comprises). Aucune erreur JS.
   python3 tests/e2e_qcm.py      (ou npm run test:qcm)"""
import pathlib, threading, functools, http.server, socketserver, re, unicodedata
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent / 'public'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/'
MEASURE = """() => {
  const fl = document.querySelector('.flash'), m = document.querySelector('.fmain');
  const els = [...fl.querySelectorAll('.fmain *')].filter(e => e.offsetParent && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  return { page: document.documentElement.scrollHeight - innerHeight, zone: m ? m.scrollHeight - m.clientHeight : 0,
    below: Math.max(...els.map(e => e.getBoundingClientRect().bottom)) - innerHeight,
    fs: Math.min(...els.map(e => parseFloat(getComputedStyle(e).fontSize))), q: (document.querySelector('.fq') || {}).textContent || '' };
}"""
norm = lambda s: re.sub(r'\s+', ' ', unicodedata.normalize('NFC', s).replace(' ', ' ').replace(' ', ' ')).strip()
ok = ko = 0
def t(c, m):
    global ok, ko
    if c: ok += 1
    else: ko += 1; print('✗', m)
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(URL + '#accueil'); pg.wait_for_selector('.modes')
    bank = pg.evaluate("async () => (await import('./js/content/qcm.js')).QCM")
    for ch, qs in bank.items():
        pg.goto(URL + f'#classe?n={ch}&m=qcm&c={len(qs)}&t=0'); pg.wait_for_selector('#launch:not([disabled])')
        pg.click('#launch'); pg.wait_for_selector('.flash')
        seen = set()
        for k in range(len(qs)):
            pg.wait_for_timeout(120)
            for state in ('question', 'réponse'):
                if state == 'réponse':
                    pg.keyboard.press('Space'); pg.wait_for_selector('.fans'); pg.wait_for_timeout(120)
                r = pg.evaluate(MEASURE)
                idx = [i for i, q in enumerate(qs) if norm(q[0]) == norm(r['q'])]
                code = f'H{ch}-{idx[0] + 1}' if idx else f'H{ch}-?'
                if state == 'question': seen.add(code)
                t(r['page'] <= 2 and r['zone'] <= 2 and r['below'] <= 1, f'{code} ({state}) : défilement ou texte coupé ({r["page"]}, {r["zone"]}, {round(r["below"])})')
                t(r['fs'] >= 16, f'{code} ({state}) : texte de {r["fs"]:.1f} px (< 16 px)')
            pg.keyboard.press('ArrowRight')
        t(len(seen) == len(qs) and f'H{ch}-?' not in seen, f'{ch} : {len(seen)} questions distinctes vues sur {len(qs)}')
    b.close()
srv.shutdown()
t(not errs, f'erreurs JS : {errs[:3]}')
print(('✗ ' if ko else '✓ ') + f'QCM au TNI : {ok} contrôles, {ko} erreur(s).')
raise SystemExit(1 if ko else 0)
