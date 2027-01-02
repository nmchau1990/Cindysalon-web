# Tạo các trang thị trấn (SEO) từ index.html để có ĐỦ chức năng như trang chính
# (menu, sticker Aktionen, chat, Termin, Preise, Galerie, Bewertungen, FAQ, thanh nút dưới).
# CHẠY LẠI sau mỗi lần sửa index.html:  python3 tools/town_pages.py
import html, json, re, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

TOWNS = [
    dict(slug='nagelstudio-bad-leonfelden', town='Bad Leonfelden', areas=['Bad Leonfelden'], min=20,
         h1='Nagelstudio nahe Bad Leonfelden',
         lead='Nur ca. 20 Minuten von Bad Leonfelden: Nägel, Pediküre, Wimpern, Friseur, Massage und HeadSpa in Vyšší Brod – ohne Termin, täglich geöffnet.',
         p1='Viele unserer Stammkundinnen kommen aus Bad Leonfelden und dem Sterngartl. Die kurze Fahrt über die Grenze lohnt sich: Gelnägel, Maniküre, Pediküre, Wimpern, Friseur, Massage und asiatischer HeadSpa – alles in einem Salon, seit 2008.',
         p2='Ideal für einen Abstecher nach der Arbeit oder am Wochenende – wir haben auch samstags und sonntags bis 20 Uhr geöffnet.'),
    dict(slug='nagelstudio-rohrbach', town='Rohrbach & Aigen-Schlägl', areas=['Rohrbach-Berg', 'Aigen-Schlägl'], min=30,
         h1='Nagelstudio für Rohrbach & Aigen-Schlägl',
         lead='Aus Rohrbach-Berg, Aigen-Schlägl und dem oberen Mühlviertel in ca. 30 Minuten bei uns: Nägel, Pediküre, Wimpern, Friseur und Massage – ohne Termin.',
         p1='Kundinnen aus dem Bezirk Rohrbach schätzen bei uns die große Auswahl an einem Ort: Nageldesign, Pediküre und Fußpflege, Wimpernverlängerung, Damen- und Herrenfriseur, Massage, HeadSpa und Laser-Haarentfernung.',
         p2='Möchten Sie mehrere Behandlungen an einem Tag? Rufen Sie kurz an, dann planen wir Ihren Besuch so, dass Sie möglichst wenig warten.'),
    dict(slug='nagelstudio-freistadt', town='Freistadt', areas=['Freistadt'], min=30,
         h1='Nagelstudio nahe Freistadt',
         lead='Von Freistadt in ca. 30 Minuten zu uns nach Vyšší Brod, direkt hinter der Grenze: Maniküre, Pediküre, Wimpern, Friseur und Massage – ohne Termin.',
         p1='Aus Freistadt und dem unteren Mühlviertel kommen viele Kundinnen für Gelnägel, Pediküre und Wimpern zu uns – und verbinden den Besuch gern mit einem Ausflug zum Kloster Vyšší Brod oder an den Lipno-Stausee.',
         p2='Bezahlen können Sie bequem in Euro, bar oder mit Karte. Kostenlose Parkplätze direkt vor dem Salon.'),
    dict(slug='nagelstudio-linz', town='Linz', areas=['Linz'], min=40,
         h1='Nagelstudio für Kundinnen aus Linz',
         lead='Rund 40 Minuten von Linz über Bad Leonfelden: Nägel, Pediküre, Wimpern, Friseur, Massage und HeadSpa an einem Ort – sieben Tage die Woche geöffnet.',
         p1='Für einen Beauty-Tag lohnt sich der Ausflug aus Linz: Nägel, Pediküre, Wimpern, Haare, Massage und HeadSpa an einem Ort – zu fairen Preisen und ohne Termin.',
         p2='Tipp: Kommen Sie zu zweit – unser Team arbeitet an mehreren Plätzen, so können Sie sich gemeinsam verwöhnen lassen.'),
    dict(slug='nagelstudio-tschechien-grenze', town='Grenze Österreich–Tschechien', areas=['Mühlviertel', 'Oberösterreich'], min=20,
         label='Tschechien Grenze',
         title='Nagelstudio, Massage & Friseur in Tschechien an der Grenze – CindySalon',
         ogtitle='Nagelstudio, Massage & Friseur in Tschechien an der Grenze – CindySalon',
         h1='Nagelstudio & Friseur in Tschechien – direkt an der Grenze',
         head='Beauty in Tschechien, nur Minuten von Österreich',
         sub='Grenzübergang Weigetschlag / Studánky · ca. 20 Min. von Bad Leonfelden · ohne Termin · täglich geöffnet',
         lead='Nagelstudio, Massage, Friseur und Wimpern in Tschechien – wenige Minuten hinter der Grenze bei Weigetschlag. Ohne Termin, 7 Tage offen, Preise in Euro.',
         p1='Seit 2008 kommen Kundinnen und Kunden aus Österreich zu uns über die Grenze: für Gelnägel, Maniküre, Pediküre und Fußpflege, Wimpernverlängerung, Damen- und Herrenfriseur, Massage, asiatischen HeadSpa und Laser-Haarentfernung – alles in einem Salon.',
         p2='Unser Team spricht Deutsch, Sie bezahlen in Euro (bar oder mit Karte), und vor dem Salon gibt es kostenlose Parkplätze. Wir haben jeden Tag geöffnet, auch an Sonn- und Feiertagen.',
         p3='Nicht nur Nägel: Bei uns bekommen Sie auch Massage (z. B. Hot-Stone), asiatischen HeadSpa, Fußpflege und einen Termin beim Damen- oder Herrenfriseur – vieles davon am selben Tag. So wird aus der kurzen Fahrt nach Tschechien ein entspannter Beauty-Ausflug.',
         faq=[
            ('Wie weit ist der Salon von der Grenze entfernt?', 'Nur wenige Minuten. Sie fahren über die B126 und den Grenzübergang Weigetschlag / Studánky nach Vyšší Brod, Studánecká 438. Von Bad Leonfelden sind es ca. 20 Minuten, von Linz ca. 40 Minuten.'),
            ('Gibt es auch Massage und Friseur, nicht nur Nägel?', 'Ja. Neben Maniküre, Gel- und Acrylnägeln, Pediküre und Wimpern bieten wir Massage (auch Hot-Stone), asiatischen HeadSpa, Laser-Haarentfernung sowie Damen- und Herrenfriseur an.'),
            ('Ist es günstiger als in Österreich?', 'Unsere Preise sind fair und oft deutlich günstiger als in Österreich – z. B. Maniküre mit Lackieren 13 €, Gel-Neumodellage 27 €. Alle Preise in Euro finden Sie in der Preisliste.'),
         ]),
]


def sub1(pattern, repl, s, flags=0):
    new, n = re.subn(pattern, repl if callable(repl) else (lambda m: repl), s, count=1, flags=flags)
    assert n == 1, pattern
    return new


def build(t):
    e = html.escape
    url = f'https://cindysalon.at/{t["slug"]}.html'
    title = t.get('title') or f'Nagelstudio nahe {t["town"]} – CindySalon Vyšší Brod, ohne Termin'
    s = re.sub(r'<link rel="alternate" hreflang[^>]*>\n', '', SRC)
    s = sub1(r'<title>.*?</title>', f'<title>{e(title)}</title>', s)
    s = sub1(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{e(t["lead"])}">', s)
    s = sub1(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s)
    s = sub1(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', s)
    s = sub1(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{e(t.get("ogtitle") or "Nagelstudio nahe " + t["town"] + " – CindySalon")}">', s)
    s = sub1(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{e(t["lead"])}">', s)
    # areaServed: put this town first
    m = re.search(r'"areaServed":(\[[^\]]*\])', s)
    if m:
        areas = json.loads(m.group(1))
        areas = t['areas'] + [a for a in areas if a not in t['areas']]
        s = s.replace(m.group(0), '"areaServed":' + json.dumps(areas, ensure_ascii=False), 1)
    # Hero: town H1 + lead
    s = sub1(r'<h1>.*?</h1>\s*<p>.*?</p>', f'<h1>{e(t["h1"])}</h1>\n<p>{e(t["lead"])}</p>', s, re.S)
    # Town section right after the hero
    others = ' · '.join(f'<a href="{o["slug"]}.html">{e(o.get("label") or o["town"])}</a>' for o in TOWNS if o is not t)
    sec = f'''</header>

<section class="band" id="anfahrt-{t["slug"]}"><div class="wrap">
<div class="head"><h2>{e(t.get("head") or "Für Kundinnen aus " + t["town"])}</h2><p>{e(t.get("sub") or "ca. " + str(t["min"]) + " Min. mit dem Auto · ohne Termin · täglich geöffnet · kostenlose Parkplätze")}</p></div>
<p>{e(t["p1"])}</p>
<p>{e(t["p2"])}</p>
{('<p>' + e(t['p3']) + '</p>') if t.get('p3') else ''}
<div class="cta"><a class="btn gold" href="https://maps.google.com/maps?cid=13545039482746925497">Route auf Google Maps</a><a class="btn ghost" href="#preise">Preise ansehen</a></div>
<p style="margin-top:14px;font-size:15px">Auch für: {others} · <a href="./">Startseite</a></p>
</div></section>'''
    s = sub1(r'</header>', sec, s)
    if t.get('faq'):
        items = ''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>\n' for q, a in t['faq'])
        s = sub1(r'(<section class="band" id="faq">.*?)(</div>\s*</div></section>)', lambda m: m.group(1) + items + m.group(2), s, re.S)
        m = re.search(r'<script type="application/ld\+json">(\{"@context": "https://schema.org", "@type": "FAQPage".*?)</script>', s, re.S)
        d = json.loads(m.group(1))
        d['mainEntity'] += [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in t['faq']]
        s = s.replace(m.group(1), json.dumps(d, ensure_ascii=False), 1)
    return s.replace('<html', '<!-- Tự tạo từ index.html bằng tools/town_pages.py – đừng sửa tay -->\n<html', 1)


if __name__ == '__main__':
    import cs_pages; cs_pages.main()  # tiếng Séc
    for t in TOWNS:
        open(os.path.join(ROOT, t['slug'] + '.html'), 'w', encoding='utf-8').write(build(t))
        print('ok', t['slug'])
