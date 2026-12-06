#!/usr/bin/env python3
"""Tests navigateur des BEX de l'espace enseignant (Playwright, Chromium).
Prérequis : `npm run chiffrer` (coffre public/prof/) et `npm run apercu` (dist/apercu.html). Mot de passe en variable MDP :
   MDP='votre mot de passe' python3 tests/e2e_bex.py
Contrôles, sur les 48 exercices, dans le fichier unique (aperçu) ET sur le site servi normalement (public/) :
 recto : aucun débordement, texte >= 14 pt, images jamais sous 150 points par pouce, logo à sa taille ;
 verso : zoom entre x1 et x4, titre rouge #c62828 souligné en 1re ligne, lignes posées sur les grandes lignes du Seyès (<= 0,3 mm),
 exercices qui ne tiennent pas listés ;
 impression réelle (moteur d'impression de Chrome, comme « Enregistrer au format PDF ») : 96 pages exactement, toutes en A4 paysage,
 pas de page blanche, recto (exercice) en page impaire et son verso (correction du même numéro) juste après, contenu à 5 mm au moins du bord ;
 fiches A4 portrait avec correction ; mobile sans défilement horizontal ; aucune erreur JS."""
import os, sys, io, re, subprocess, tempfile, pathlib, threading, functools, http.server, socketserver
from collections import Counter
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
PW = os.environ.get('MDP', 'apercu-histoire-cm2')
ALL = 'ch0 ch1 ch2 ch3 ch4 ch5 ch6 ch7'
ok = ko = 0
def t(c, m):
    global ok, ko
    if c: ok += 1
    else: ko += 1; print('✗', m)

# Site servi normalement (fichiers séparés, comme sur Vercel)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT / 'public')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
SITES = {'aperçu': (ROOT / 'dist/apercu.html').as_uri(), 'site': f'http://127.0.0.1:{srv.server_address[1]}/'}

def login(p, url):
    p.goto(url + '#prof'); p.wait_for_selector('#pw'); p.fill('#pw', PW); p.click('#pgo')
    p.wait_for_selector('#pnums', timeout=30000)
def choose(p, sel):
    p.click('#pclear'); p.fill('#pnums', sel); p.click('#psel button[type=submit]'); p.wait_for_timeout(150)
def bex(p):
    p.click('#pprint'); p.wait_for_selector('#xpaper'); p.click('[data-v="bex"]'); p.wait_for_selector('#xpaper[data-ready="1"]', timeout=180000)

RECTO = """() => { const PT = 96 / 72; const out = [];
  for (const r of document.querySelectorAll('.brecto')) {
    const b = r.querySelector('.bbody'), q = r.querySelector('.bq'), d = r.querySelector('.bdocs');
    const over = Math.max(b.scrollHeight - b.clientHeight, b.scrollWidth - b.clientWidth, q.scrollHeight - q.clientHeight, q.scrollWidth - q.clientWidth, d.scrollHeight - d.clientHeight, d.scrollWidth - d.clientWidth);
    const fs = [...b.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(e => parseFloat(getComputedStyle(e).fontSize) / PT);
    const z = Number(getComputedStyle(document.querySelector('#xpaper')).zoom) || 1;
    const dpi = [...r.querySelectorAll('.bdocs img')].map(im => im.naturalWidth / (im.getBoundingClientRect().width / z / 96));
    out.push({ n: r.dataset.n, over, minPt: Math.min(...fs), dpi: Math.min(...dpi), logo: [...r.querySelectorAll('.logo-img')].map(l => l.getBoundingClientRect().width / z) });
  } return out; }"""
VERSO = """() => { const MM = 96 / 25.4; const out = [];
  for (const v of document.querySelectorAll('.bverso')) {
    const z = Number(v.dataset.z), big = 8 * z * MM, k = Number(getComputedStyle(document.querySelector('#xpaper')).zoom) || 1;
    const top = v.querySelector('.bsvg').getBoundingClientRect().top / k; let ref = null, dev = 0;
    for (const l of v.querySelectorAll('.bline')) { const r = l.getBoundingClientRect(); const off = (r.top / k - top) / big, f = off - Math.floor(off); if (ref === null) ref = f;
      const h = r.height / k / big; dev = Math.max(dev, Math.abs(f - ref) * 8 * z, Math.abs(h - Math.round(h)) * 8 * z); }
    const first = v.querySelector('.btext').firstElementChild, s = getComputedStyle(first);
    const t = v.querySelector('.btext');
    out.push({ n: v.dataset.c, z, dev, titre: first.classList.contains('btitre') && s.color === 'rgb(198, 40, 40)' && s.textDecorationLine.includes('underline'),
      over: t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1 });
  } return out; }"""

def check_pdf(data, where, n):
    """Vérifie le PDF produit par le moteur d’impression du navigateur."""
    from pypdf import PdfReader
    rd = PdfReader(io.BytesIO(data)); pages = rd.pages
    t(len(pages) == 2 * n, f'{where} : PDF de {len(pages)} pages au lieu de {2 * n} (recto + verso par exercice)')
    for i, pg in enumerate(pages):
        w, h = float(pg.mediabox.width), float(pg.mediabox.height)
        t(abs(w - 841.89) <= 1.5 and abs(h - 595.28) <= 1.5, f'{where} : page {i + 1} au format {w:.1f} × {h:.1f} pt (attendu A4 paysage 841,9 × 595,3)')
    txt = [pg.extract_text() or '' for pg in pages]
    for i in range(0, len(pages) - 1, 2):
        rec, ver = txt[i], txt[i + 1]
        t(rec.strip() != '' and ver.strip() != '', f'{where} : page blanche en {i + 1} ou {i + 2}')
        t('Correction de' not in rec, f'{where} : la page {i + 1} devrait être un recto (exercice)')
        m = re.search(r'Correction de l\S+exercice (\d\d)', ver)
        t(bool(m), f'{where} : la page {i + 2} devrait être un verso (correction)')
        if m: t(re.search(rf'\b{m.group(1)}\b', rec) is not None, f'{where} : le verso {m.group(1)} (page {i + 2}) ne suit pas son exercice')
    # Marges : rien d’imprimé à moins de 5 mm du bord (zone que beaucoup d’imprimantes n’impriment pas)
    with tempfile.TemporaryDirectory() as d:
        f = pathlib.Path(d) / 'b.pdf'; f.write_bytes(data)
        subprocess.run(['pdftoppm', '-r', '40', '-png', str(f), str(pathlib.Path(d) / 'p')], check=True)
        from PIL import Image, ImageOps
        for im_path in sorted(pathlib.Path(d).glob('p-*.png')):
            im = Image.open(im_path).convert('L'); W_, H_ = im.size; bb = ImageOps.invert(im).point(lambda v: 255 if v > 8 else 0).getbbox()
            px = 5 / 25.4 * 40
            t(bb is not None and bb[0] >= px and bb[1] >= px and W_ - bb[2] >= px and H_ - bb[3] >= px, f'{where} : {im_path.stem} : contenu à moins de 5 mm du bord ({bb}, {W_}×{H_})')

with sync_playwright() as pw:
    br = pw.chromium.launch()
    errs = []
    for site, url in SITES.items():
        for W in ([1280, 1920, 1024] if site == 'aperçu' else [1440]):
            pg = br.new_page(viewport={'width': W, 'height': 900}); pg.on('pageerror', lambda e: errs.append(f'{site}: {e}'))
            login(pg, url); choose(pg, ALL); bex(pg)
            R = pg.evaluate(RECTO); V = pg.evaluate(VERSO)
            where = f'{site} {W}px'
            t(len(R) == 48 and len(V) == 48, f'{where} : {len(R)} rectos et {len(V)} versos au lieu de 48')
            for r in R:
                t(r['over'] <= 1, f'{where} : le recto {r["n"]} déborde ({r["over"]} px)')
                t(r['minPt'] >= 13.9, f'{where} : recto {r["n"]} : texte à {r["minPt"]:.1f} pt (< 14 pt)')
                t(r['dpi'] >= 149, f'{where} : recto {r["n"]} : image agrandie au-delà de sa netteté ({r["dpi"]:.0f} ppp)')
                t(all(28 <= w <= 60 for w in r['logo']), f'{where} : recto {r["n"]} : logo de {r["logo"]} px')
            for v in V:
                t(1 <= v['z'] <= 4, f'{where} : verso {v["n"]} : zoom {v["z"]}')
                t(v['titre'], f'{where} : verso {v["n"]} : titre rouge souligné absent de la 1re ligne')
                t(v['dev'] <= 0.3, f'{where} : verso {v["n"]} : lignes décalées de {v["dev"]:.2f} mm')
            trop = [v['n'] for v in V if v['over']]
            if W == 1280 and site == 'aperçu':
                print('Zoom des versos :', dict(sorted(Counter(v['z'] for v in V).items(), reverse=True)))
                print(f'Écart maximal des lignes sur le Seyès : {max(v["dev"] for v in V):.3f} mm ; images : {min(r["dpi"] for r in R):.0f} ppp au moins ; texte du recto : {min(r["minPt"] for r in R):.1f} pt au moins')
                print('Versos qui ne tiennent pas, même à ×1 :', trop or 'aucun')
            msg = pg.evaluate("document.querySelector('#xover').hidden ? '' : document.querySelector('#xover').textContent")
            t(bool(trop) == bool(msg), f'{where} : message de débordement incohérent ({trop}, « {msg} »)')
            # Impression réelle par le moteur du navigateur : le format vient uniquement de la règle @page posée par l’app.
            check_pdf(pg.pdf(prefer_css_page_size=True, print_background=True), f'{where} impression', 48)
            pg.close()
    # Fiches A4 portrait : un exercice par page, correction au verso
    pg = br.new_page(viewport={'width': 1280, 'height': 900}); pg.on('pageerror', lambda e: errs.append(str(e)))
    login(pg, SITES['aperçu']); choose(pg, '00, 13, 41, 62')
    pg.click('#pprint'); pg.wait_for_selector('#xpaper'); pg.click('[data-v="page"]'); pg.wait_for_selector('#xcorr'); pg.check('#xcorr'); pg.wait_for_selector('#xpaper[data-ready="1"]')
    t(pg.locator('.xsheet.xverso').count() == 4, 'A4 portrait : 4 pages de correction attendues')
    t(pg.locator('.xsheet:not(.xverso) .xex').count() == 4, 'A4 portrait : 4 exercices attendus')
    pg.close()
    # Mobile : aucun défilement horizontal (accueil de l'espace, aperçu BEX)
    pg = br.new_page(viewport={'width': 390, 'height': 800}); pg.on('pageerror', lambda e: errs.append(str(e)))
    login(pg, SITES['aperçu']); choose(pg, '00, 01')
    w = pg.evaluate('[document.documentElement.scrollWidth, document.documentElement.clientWidth]'); t(w[0] <= w[1], f'mobile (accueil) : défilement horizontal {w}')
    bex(pg)
    w = pg.evaluate('[document.documentElement.scrollWidth, document.documentElement.clientWidth]'); t(w[0] <= w[1] + 1, f'mobile (BEX) : défilement horizontal {w}')
    pg.close(); br.close()
srv.shutdown()
t(not errs, f'erreurs JavaScript : {errs}')
print(f"{'✗' if ko else '✓'} BEX navigateur : {ok} contrôles réussis, {ko} erreur(s)")
sys.exit(1 if ko else 0)
