#!/usr/bin/env python3
"""Tests dans un vrai navigateur (Playwright) : les 4 modes, plusieurs tailles d'écran.

    python3 tests/e2e.py            (sert le dossier public/ sur un port local)

Vérifie : aucune erreur JavaScript, aucun débordement horizontal, chaque bonne réponse acceptée,
le clavier (Tab → focus visible, Entrée), et le contraste des textes principaux.
Prérequis : pip install playwright && playwright install chromium (ou Chrome installé).
Vérifie aussi : sur le TNI, pas de défilement et chaque image du document entièrement visible ; sur téléphone, texte d'au moins 15,5 px.
"""
import functools, http.server, os, shutil, socketserver, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
PORT = 8766
SIZES = {'mobile': (390, 844), 'portable': (1280, 800), 'fenetre': (1200, 650), 'tni': (1920, 1080)}
errors, checks = [], [0]


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', PORT), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def ok(cond, where, msg):
    checks[0] += 1
    if not cond:
        errors.append(f'{where} : {msg}')
        print('  ✗', where, msg)


# Répond à l'exercice affiché (juste, ou faux si wrong=True) en lisant l'objet exercice attaché au DOM.
ANSWER_JS = r"""
([wrong]) => {
  const root = document.querySelector('.ex'); if (!root) return 'pas d\'exercice';
  const ex = root.__ex;
  if (ex.kind === 'ecrit') {
    root.querySelector('[data-reveal]')?.click(); root.querySelector(`[data-star="${wrong ? 1 : 3}"]`).click(); return ex.kind; }
  if (ex.kind === 'order') {
    const seq = wrong ? [...ex.order].reverse() : ex.order;
    seq.forEach((L) => root.querySelector(`button.olet[data-l="${L}"]`).click()); root.querySelector('[data-validate]').click(); return ex.kind; }
  if (ex.kind === 'pick') {
    const ks = wrong ? [ex.pick.toks.findIndex((t, k) => t.word && !ex.pick.correct.includes(k) && !(ex.pick.optional || []).includes(k) && !(ex.pick.accept || []).includes(k))] : ex.pick.correct;
    ks.forEach((k) => root.querySelector(`button.tok[data-k="${k}"]`).click()); root.querySelector('[data-validate]').click(); return ex.kind; }
  const i = wrong ? ex.choices.findIndex((_, j) => !ex.correct.includes(j)) : ex.correct[0];
  const b = root.querySelector(`button.choice[data-i="${i}"]`); if (b.disabled) { root.querySelector(`button.choice[data-i="${ex.correct[0]}"]`).click(); } else b.click(); return ex.kind;
}"""


def nav(page, hash_):
    """Change d'écran (même si l'adresse est déjà la bonne)."""
    page.evaluate("(h) => { location.hash = '#accueil'; setTimeout(() => { location.hash = h; }, 30); }", hash_)
    page.wait_for_timeout(150)


READY = []


def select(page, ids, scope=''):
    for nid in [f'{i:02d}' for i in range(0, 8)]:
        if page.locator(f'{scope}.ncard[data-id="{nid}"]').count() == 0:
            continue
        on = page.locator(f'{scope}.ncard[data-id="{nid}"][aria-pressed="true"]').count() > 0
        if on != (nid in ids):
            page.click(f'{scope}.ncard[data-id="{nid}"]')


def no_overflow(page, where):
    w = page.evaluate('() => [document.documentElement.scrollWidth, window.innerWidth]')
    if w[0] > w[1] + 1:
        culprit = page.evaluate('''() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right) + ' ' + (e.textContent || '').slice(0, 40)).slice(-4).join(' | ')''')
        ok(False, where, f'débordement horizontal ({w[0]} px > {w[1]} px) : {culprit}')
    else:
        ok(True, where, '')


REACH_JS = r"""() => {
  const re = /Quitter|Suivant|suivant|Rejouer|Bilan|Terminer|Continuer|Refaire|Recommencer|Montrer la réponse|Valider|Vérifier/;
  const sel = '[data-next], [data-act="primary"], [data-act="next"], [data-act="home"], [data-act="again"], [data-a="primary"], [data-a="quit"], [data-a="next"], button, a.btn';
  const cands = [...document.querySelectorAll(sel)].filter((b) => !b.disabled && (b.matches('[data-next],[data-act],[data-a]') || re.test(b.textContent)));
  const vw = innerWidth, vh = innerHeight;
  const reach = (b) => {
    let r = b.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || getComputedStyle(b).visibility === 'hidden') return false;
    // Un parent en overflow hidden/clip ne laisse pas l’utilisateur faire défiler : le bouton doit déjà y être visible.
    for (let a = b.parentElement; a; a = a.parentElement) {
      const cs = getComputedStyle(a), oy = cs.overflowY, ox = cs.overflowX;
      if (!/hidden|clip/.test(oy + ox)) continue;
      const root = a === document.body || a === document.documentElement;
      const ar = root ? { top: 0, bottom: vh, left: 0, right: vw } : a.getBoundingClientRect();
      if (root && !/hidden|clip/.test(oy)) continue;
      if (r.top < ar.top - 1 || r.bottom > ar.bottom + 1) return false;
    }
    // Défilement de la page, comme le ferait l’utilisateur.
    const y = scrollY;
    window.scrollTo(0, Math.max(0, y + r.top + r.height / 2 - vh / 2));
    r = b.getBoundingClientRect();
    const inside = r.top >= -1 && r.bottom <= vh + 1 && r.left >= -1 && r.right <= vw + 1;
    const hit = document.elementFromPoint(Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), Math.min(vh - 1, Math.max(0, r.top + r.height / 2)));
    const okHit = hit && (hit === b || b.contains(hit));
    window.scrollTo(0, y);
    return inside && okHit;
  };
  const okList = cands.filter(reach);
  return [okList.length, cands.length, cands.slice(0, 6).map((b) => b.textContent.trim().slice(0, 24))];
}"""


def reachable(page, where):
    """Garde : un bouton pour continuer ou quitter est visible, ou atteignable en faisant défiler la page."""
    n, total, names = page.evaluate(REACH_JS)
    ok(n > 0, where, f'aucun bouton pour continuer ou quitter n’est atteignable ({total} bouton(s) : {names})')


def answer_until_next(page, where, wrong=False):
    """Répond, puis clique sur « suivant » quand il apparaît."""
    kind = page.evaluate(ANSWER_JS, [wrong])
    if wrong:  # 2e essai éventuel (Apprendre : 2 essais) → bonne réponse
        if page.locator('[data-next]').count() == 0:
            page.evaluate(ANSWER_JS, [False])
    page.wait_for_selector('[data-next]', timeout=4000)
    fb = page.locator('.ex-fb .fb').first
    ok(fb.count() > 0, where, f'pas de retour après la réponse ({kind})')
    if not wrong:
        ok('ok' in (fb.get_attribute('class') or ''), where, f'bonne réponse refusée ({kind}) : {fb.inner_text()[:120]}')
    no_overflow(page, where)
    reachable(page, where + ' (réponse)')
    page.click('[data-next]')
    return kind


def flow_learn(page, size, nid):
    where = f'[{size}] Apprendre {nid}'
    nav(page, f'#apprendre?n={nid}')
    page.wait_for_selector('#go:not([disabled])')
    page.click('#go')
    page.wait_for_selector('.lesson')
    no_overflow(page, where + ' leçon')
    page.click('#next')
    for _ in range(4):
        no_overflow(page, where + ' méthode')
        page.click('#next')
    for _ in range(4):
        page.click('#step')
    no_overflow(page, where + ' exemple guidé')
    page.click('#next')
    kinds = set()
    for k in range(6):
        page.wait_for_selector('.ex')
        kinds.add(answer_until_next(page, f'{where} ex{k + 1}', wrong=(k == 2)))
    page.wait_for_selector('.score')
    ok(page.locator('.score').inner_text().endswith('/ 6'), where, 'bilan absent (5 exercices + 1 tâche « J’écris »)')
    reachable(page, where + ' bilan')
    ok('ecrit' in kinds, where, 'pas de tâche « J’écris » dans À toi de jouer')
    return kinds


def flow_revise(page, size):
    where = f'[{size}] Réviser'
    nav(page, '#reviser')
    page.wait_for_selector('#go')
    select(page, tuple(READY))
    page.click('.chip[data-g="count"][data-v="10"]')
    page.click('#go')
    for k in range(10):
        page.wait_for_selector('.ex')
        answer_until_next(page, f'{where} q{k + 1}', wrong=(k % 4 == 1))
    page.wait_for_selector('.score')
    ok(page.locator('.why, .score').count() > 0, where, 'bilan absent')
    no_overflow(page, where + ' bilan')
    reachable(page, where + ' bilan')


def flow_train(page, size, level='mix', length='toutes', ecrit='avec'):
    where = f'[{size}] S\'entraîner (niveau {level}, documents {length}, écrit {ecrit})'
    nav(page, '#entrainer')
    page.wait_for_selector('#go')
    select(page, tuple(READY))
    page.click('.chip[data-g="count"][data-v="10"]')
    page.click(f'.chip[data-g="level"][data-v="{level}"]')
    page.click(f'.chip[data-g="len"][data-v="{length}"]')
    page.click(f'.chip[data-g="ecrit"][data-v="{ecrit}"]')
    no_overflow(page, where + ' réglages')
    page.click('#go')
    for k in range(10):
        page.wait_for_selector('.ex')
        answer_until_next(page, f'{where} ex{k + 1}', wrong=(k in (1, 6)))
    page.wait_for_selector('#redo-wrong')
    reachable(page, where + ' bilan')
    page.click('#redo-wrong')
    page.wait_for_selector('.ex')
    answer_until_next(page, f'{where} refaire')


def flow_class(page, size, mode='calcul', levels=(1, 2, 3), length='toutes'):
    where = f'[{size}] En classe ({mode}, niveaux {levels}, documents {length})'
    nav(page, '#classe')
    page.wait_for_selector('#launch')
    select(page, tuple(READY), '#pk ')
    if page.locator(f'.chip[data-g="mode"][data-v="{mode}"]').count():
        page.click(f'.chip[data-g="mode"][data-v="{mode}"]')
    if mode == 'calcul':
        for lv in (1, 2, 3):
            on = page.locator(f'[data-lv="{lv}"][aria-pressed="true"]').count() > 0
            if on != (lv in levels):
                page.click(f'[data-lv="{lv}"]')
        if len(levels) > 1 and not page.locator('[data-t="side"]').is_checked():
            page.click('[data-t="side"]')
        page.click(f'.chip[data-g="len"][data-v="{length}"]')
    no_overflow(page, where + ' réglages')
    page.click('#launch')
    page.wait_for_selector('.flash')
    for k in range(6):
        page.wait_for_function("() => [...document.querySelectorAll('.fmain img')].every((i) => i.complete)", timeout=5000)
        page.wait_for_timeout(200)
        no_overflow(page, f'{where} écran {k + 1}')
        reachable(page, f'{where} écran {k + 1}')
        if size == 'tni':  # le zoom doit remplir l'écran sans défilement vertical
            h = page.evaluate('() => [document.documentElement.scrollHeight, window.innerHeight]')
            ok(h[0] <= h[1] + 2, f'{where} écran {k + 1}', f'défilement vertical ({h[0]} > {h[1]})')
            inner = page.evaluate("() => { const m = document.querySelector('.fmain'); return [m.scrollHeight, m.clientHeight, getComputedStyle(m).getPropertyValue('--z')]; }")
            ok(inner[0] <= inner[1] + 2, f'{where} écran {k + 1}', f'le contenu déborde de l’écran TNI ({inner})')
        if size == 'mobile':  # texte lisible sur téléphone (texte du document, légende, question, propositions)
            fs = page.evaluate("() => Math.min(99, ...[...document.querySelectorAll('.ftexte .texte, .fq.qtext, .fchoices span, figure.doc figcaption')].map((t) => parseFloat(getComputedStyle(t).fontSize)))")
            ok(fs >= 15.5, f'{where} écran {k + 1}', f'texte trop petit sur téléphone ({fs} px)')
        page.wait_for_function("() => [...document.querySelectorAll('.fmain img')].every((i) => i.complete)", timeout=5000)
        page.wait_for_timeout(150)
        if size == 'tni':  # chaque image du document est entièrement visible
            img = page.evaluate("() => [...document.querySelectorAll('.fmain img')].map((i) => { const r = i.getBoundingClientRect(); return [i.complete && i.naturalWidth > 0, r.bottom <= innerHeight + 1, Math.round(r.height)]; })")
            ok(all(a and b and h > 120 for a, b, h in img), f'{where} écran {k + 1}', f'image absente, coupée ou trop petite {img}')
        page.keyboard.press('Space')
        page.wait_for_selector('.fans')
        if mode == 'ecrit':  # ①, puis ②, puis ③
            for n in (2, 3):
                page.keyboard.press('Space')
                page.wait_for_timeout(120)
            ok(page.locator('.ec-paras li').count() == 3, f'{where} écran {k + 1}', 'les 3 paragraphes de la réponse type doivent s’afficher')
            if size == 'tni':
                inner = page.evaluate("() => { const m = document.querySelector('.fmain'); return [m.scrollHeight, m.clientHeight]; }")
                ok(inner[0] <= inner[1] + 2, f'{where} réponse {k + 1}', f'la réponse type déborde ({inner})')
        no_overflow(page, f'{where} réponse {k + 1}')
        reachable(page, f'{where} réponse {k + 1}')
        page.keyboard.press('ArrowRight')
    # aller à la fin
    for _ in range(30):
        if page.locator('.fend').count():
            break
        page.keyboard.press('ArrowRight')
    page.wait_for_selector('.recap', timeout=5000)
    ok(page.locator('.recap > div').count() >= 4, where, 'récapitulatif incomplet')
    reachable(page, where + ' récapitulatif')
    # Les boutons de fin (Rejouer, Quitter) doivent être atteignables, même quand le récapitulatif est plus haut que l’écran.
    for act in ('again', 'home'):
        b = page.locator(f'.fend [data-act="{act}"]')
        ok(b.count() == 1, where, f'bouton {act} absent du récapitulatif')
        if b.count():
            b.scroll_into_view_if_needed()
            ok(page.evaluate("(b) => { const r = b.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.bottom <= innerHeight + 1 && r.top >= -1 && !!h && (h === b || b.contains(h)); }", b.element_handle()), where, f'récapitulatif : bouton « {b.inner_text().strip()} » hors de l’écran')


def res_check(page, size):
    """Ressources du manuel : listées dans les réglages En classe, et pendant la séance (bouton 🎬, touche R)."""
    where = f'[{size}] ressources'
    nav(page, '#classe?n=05&m=calcul&l=1,2,3&s=1&c=8&t=0&lg=explorer')
    page.wait_for_selector('#launch')
    links = page.locator('#res a.res')
    ok(links.count() == 7, where, f'7 liens attendus pour la notion 05, {links.count()} affichés')
    bad = page.evaluate("() => [...document.querySelectorAll('#res a.res')].filter((a) => a.target !== '_blank' || !/noopener/.test(a.rel) || !a.href.startsWith('https://')).length")
    ok(bad == 0, where, f'{bad} lien(s) sans nouvel onglet / noopener / https')
    no_overflow(page, where)
    page.click('#launch')
    page.wait_for_selector('.flash .fmain')
    ok(page.locator('[data-act="res"]').count() == 1, where, 'pas de bouton 🎬 dans la séance')
    page.keyboard.press('r')
    page.wait_for_selector('#resdlg[open]')
    ok(page.locator('#resdlg[open] a.res').count() == 7, where, 'la fenêtre ne liste pas les 7 ressources')
    page.keyboard.press('ArrowRight')  # bloqué tant que la fenêtre est ouverte
    ok(page.locator('.fcount').inner_text().startswith('1 /'), where, 'la flèche change d’écran sous la fenêtre')
    page.keyboard.press('Escape')
    page.wait_for_timeout(150)
    ok(page.locator('#resdlg[open]').count() == 0 and page.locator('.flash .fmain').count() == 1, where, 'Échap ne ferme pas la fenêtre ou quitte la séance')
    page.keyboard.press('Escape')
    page.wait_for_timeout(150)


def prof_check(page, size):
    """Espace enseignant : mot de passe, sélection, projection (question par question, correction), impression."""
    import os
    where = f'[{size}] espace enseignant'
    if not os.path.exists(os.path.join(os.path.dirname(__file__), '..', 'public', 'prof', 'cle.json')):
        print(f'  {where} : pas encore chiffré, test sauté'); return
    nav(page, '#prof')
    page.wait_for_selector('#pw')
    page.fill('#pw', 'pas-le-bon-mot-de-passe'); page.click('#pweye')
    ok(page.get_attribute('#pw', 'type') == 'text', where, 'le bouton 👁 n’affiche pas le mot de passe')
    page.click('#pweye'); page.click('#pgo')
    page.wait_for_function("document.querySelector('#pmsg').textContent.includes('incorrect')", timeout=20000)
    # Une espace tapée par erreur à la fin est tolérée ; « Rester connectée » garde l'accès après rechargement.
    page.fill('#pw', os.environ.get('PROF_MDP', 'apercu-histoire-cm2') + ' '); page.check('#premember'); page.click('#pgo')
    try:
        page.wait_for_selector('#pnums', timeout=20000)
    except Exception:
        print(f'  {where} : mot de passe de test refusé (coffre chiffré avec votre mot de passe), test sauté'); return
    page.reload(); page.wait_for_selector('#pnums', timeout=20000)
    ok(page.locator('#pw').count() == 0, where, '« Rester connectée » : le mot de passe est redemandé après rechargement')
    no_overflow(page, where)
    page.click('#pclear')
    page.fill('#pnums', '00, 13, 25, 99'); page.click('#psel button')
    ok(page.locator('#pcart li').count() == 3, where, 'sélection « 00, 13, 25 » non prise en compte')
    ok('99' in page.inner_text('#punk'), where, 'numéro inconnu non signalé')
    page.click('#pplay'); page.wait_for_selector('.pplay')
    ok(page.locator('.pql li').count() == 0, where, 'les questions doivent apparaître une par une')
    page.keyboard.press(' '); page.wait_for_timeout(80)
    ok(page.locator('.pql li').count() == 1, where, 'Espace n’affiche pas la première question')
    page.keyboard.press('c'); page.wait_for_timeout(80)
    ok(page.locator('.pcorr').count() >= 1, where, 'C n’affiche pas la correction')
    for _ in range(3):
        page.keyboard.press('ArrowRight'); page.keyboard.press('a'); page.keyboard.press('c'); page.wait_for_timeout(150)
        if size != 'mobile':  # au TNI, texte jamais sous 16 px (consignes, questions, corrections)
            fs = page.evaluate("() => Math.min(99, ...[...document.querySelectorAll('.pq li, .pq p, .pcorr')].filter((e) => e.offsetParent).map((e) => parseFloat(getComputedStyle(e).fontSize)))")
            ok(fs >= 15.9, where, f'texte sous 16 px en projection ({fs} px) sur l’exercice {page.inner_text(".fnotion b")}')
        if size == 'tni':
            ov = page.evaluate("() => { const q = document.querySelector('.pq'), d = document.querySelector('.pdocs'); return Math.max(q.scrollHeight - q.clientHeight, d.scrollHeight - d.clientHeight, document.documentElement.scrollHeight - innerHeight); }")
            ok(ov <= 2, where, f'défilement au TNI ({ov}px) sur l’exercice {page.inner_text(".fnotion b")}')
    reachable(page, where + ' projection')
    page.keyboard.press('Escape'); page.wait_for_selector('#pprint')
    # Deuxième projection de suite : elle garde le plein écran (body.tni-play) et la page ne défile pas.
    for n in (2, 3):
        page.click('#pplay'); page.wait_for_selector('.pplay'); page.wait_for_timeout(150)
        ok(page.evaluate("() => document.body.classList.contains('tni-play')"), where, f'projection n° {n} : body.tni-play a été retiré')
        page.keyboard.press('a'); page.wait_for_timeout(150)
        if size != 'mobile':
            sc = page.evaluate("() => document.documentElement.scrollHeight - innerHeight")
            ok(sc <= 2, where, f'projection n° {n} : la page défile ({sc} px)')
        ok(page.locator('.site-header:visible').count() == 0, where, f'projection n° {n} : l’en-tête du site réapparaît')
        reachable(page, f'{where} projection n° {n}')
        page.keyboard.press('Escape'); page.wait_for_selector('#pprint')
        ok(not page.evaluate("() => document.body.classList.contains('tni-play')"), where, f'après la projection n° {n} : body.tni-play doit être retiré')
    page.click('#pprint'); page.wait_for_selector('#xpaper')
    ok(page.locator('.xex').count() == 3 and page.locator('.xpaper .pcorr').count() == 0, where, 'impression : 3 exercices, sans correction')
    page.click('#xback'); page.wait_for_selector('#plock')
    page.click('#plock'); page.wait_for_timeout(100)
    nav(page, '#prof'); page.wait_for_selector('#pw')
    page.reload(); page.wait_for_selector('#pw')
    ok(page.evaluate("() => !localStorage.getItem('cm2-histoire-prof') && !sessionStorage.getItem('cm2-histoire-prof')"), where, 'Verrouiller doit oublier le mot de passe sur cet ordinateur')


def zoom_check(page, size):
    """Un document s'ouvre en grand (clic ou toucher), se zoome, se ferme avec Échap ; au TNI, la touche Z."""
    where = f'[{size}] agrandir un document'
    nav(page, '#apprendre?n=00')
    page.wait_for_selector('#go:not([disabled])')
    page.click('#go')
    page.click('[data-phase="2"]')  # exemple guidé : toujours un document
    page.wait_for_selector('.ex figure.doc img')
    page.click('.ex figure.doc img')
    page.wait_for_selector('.zoomer')
    page.click('.zoomer [data-z="+"]')
    t = page.evaluate("() => document.querySelector('.zstage img').style.transform")
    ok('scale(1.4' in t, where, f'zoom + sans effet ({t})')
    no_overflow(page, where)
    page.keyboard.press('Escape')
    page.wait_for_timeout(100)
    ok(page.locator('.zoomer').count() == 0, where, 'Échap ne ferme pas')
    if size == 'portable':  # loupe à la souris
        box = page.locator('.ex figure.doc img').bounding_box()
        page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
        page.wait_for_timeout(100)
        ok(page.evaluate("() => getComputedStyle(document.querySelector('.loupe')).display") == 'block', where, 'pas de loupe au survol')
        page.mouse.move(2, 2)
    # TNI : touche Z, puis Échap ferme le zoom sans quitter la séance
    nav(page, '#classe?n=00,01,02&m=calcul&l=1,2,3&s=1&c=12&t=0&lg=explorer')
    page.wait_for_selector('#launch')
    page.click('#launch')
    page.wait_for_selector('.flash')
    for _ in range(11):  # aller jusqu'à un écran avec un document (la frise n'en a pas)
        if page.locator('.fmain figure.doc img').count():
            break
        page.keyboard.press('ArrowRight')
        page.wait_for_timeout(80)
    page.keyboard.press('z')
    page.wait_for_selector('.zoomer')
    page.keyboard.press('Escape')
    page.wait_for_timeout(100)
    ok(page.locator('.zoomer').count() == 0 and page.locator('.flash').count() == 1, where, 'Échap doit fermer le zoom et rester dans la séance')
    page.keyboard.press('Escape')


def keyboard_and_contrast(page, size):
    where = f'[{size}] clavier / contraste'
    nav(page, '#accueil')
    page.wait_for_selector('.modes')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    outline = page.evaluate('() => { const e = document.activeElement; const s = getComputedStyle(e); return [e.tagName, s.outlineStyle, s.outlineWidth, s.boxShadow]; }')
    ok(outline[0] in ('A', 'BUTTON') and (outline[1] != 'none' or outline[3] != 'none'), where, f'focus non visible {outline}')
    # contraste des textes et boutons principaux
    ratios = page.evaluate(r"""() => {
      const lum = (c) => { const m = c.match(/\d+(\.\d+)?/g).map(Number); const v = m.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const bgOf = (e) => { while (e) { const b = getComputedStyle(e).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b; e = e.parentElement; } return 'rgb(255,255,255)'; };
      return [...document.querySelectorAll('h1, h2, p, .btn, .mode .go, .nstate, .ntitle, .nnum, .brand span, .nav a')].filter((e) => e.offsetParent).slice(0, 80).map((e) => {
        const a = lum(getComputedStyle(e).color), b = lum(bgOf(e)); const r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        return [e.tagName + '.' + e.className, Math.round(r * 100) / 100, parseFloat(getComputedStyle(e).fontSize)];
      });
    }""")
    for tag, r, fs in ratios:
        need = 3 if fs >= 24 else 4.5
        ok(r >= need, where, f'contraste {r} < {need} pour {tag}')


def main():
    srv = serve()
    exe = shutil.which('google-chrome') or shutil.which('chromium')
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
        for size, (w, h) in SIZES.items():
            ctx = browser.new_context(viewport={'width': w, 'height': h}, locale='fr-FR')
            page = ctx.new_page()
            page.on('pageerror', lambda e, s=size: errors.append(f'[{s}] erreur JS : {e}'))
            page.on('console', lambda m, s=size: m.type == 'error' and 'fonts.g' not in m.text and errors.append(f'[{s}] console : {m.text}'))
            page.goto(f'http://127.0.0.1:{PORT}/#accueil')
            page.wait_for_selector('.modes')
            READY[:] = page.evaluate("async () => (await import('./js/content/notions.js')).READY.map((n) => n.id)")
            ok(page.locator('.picker .ncard:not(.soon)').count() == len(READY), f'[{size}] accueil', f'il faut {len(READY)} notions prêtes')
            ok(page.locator('.picker .ncard.soon').count() == 8 - len(READY), f'[{size}] accueil', 'notions « Bientôt »')
            no_overflow(page, f'[{size}] accueil')
            keyboard_and_contrast(page, size)
            zoom_check(page, size)
            res_check(page, size)
            prof_check(page, size)
            kinds = set()
            for nid in READY:
                kinds |= flow_learn(page, size, nid)
            flow_revise(page, size)
            flow_train(page, size)
            flow_train(page, size, level=3)
            flow_train(page, size, level='mix', length='explorer')
            flow_train(page, size, level='mix', length='croises')
            flow_train(page, size, level=1, length='un')
            flow_train(page, size, ecrit='seul')
            flow_train(page, size, ecrit='sans')
            flow_class(page, size)
            flow_class(page, size, levels=(3,))
            flow_class(page, size, levels=(1, 2))
            flow_class(page, size, length='explorer')
            flow_class(page, size, length='croises')
            flow_class(page, size, length='un')
            flow_class(page, size, mode='qcm')
            flow_class(page, size, mode='ecrit')
            print(f'  {size} : parcours terminés (types vus en Apprendre : {", ".join(sorted(kinds))})')
            ctx.close()
        browser.close()
    srv.shutdown()
    print(f"\n{'✗' if errors else '✓'} {checks[0]} contrôles dans le navigateur, {len(errors)} problème(s).")
    for e in errors[:40]:
        print('  •', e)
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
