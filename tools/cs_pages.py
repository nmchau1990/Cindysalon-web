# Tạo các trang tiếng Séc từ trang tiếng Đức: index→cesky, rabatt→sleva, datenschutz→ochrana-udaju
# Tự chạy cùng tools/town_pages.py. Nếu câu tiếng Đức bị sửa, script báo lỗi câu nào cần dịch lại.
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WE = '+420 732 578 888'

KURS = 25  # Kč za 1 € (stejně jako v knihách salonu)
def kc_num(x):
    v = float(x.replace(',', '.')) * KURS
    return (f'{v:,.0f}' if v == int(v) else f'{v:,.2f}').replace(',', '\u00a0').replace('.', ',')

def add_kc(s):
    # každá cena v textu: "27 €" → "675 Kč (27 €)"; poukaz (platí se v €) a kurz zůstávají
    def r(m):
        before = s[max(0, m.start() - 12):m.start()]
        if 'online od ' in before or m.group(1) == '1' or '.html (od ' in before: return m.group(0)
        return f'{kc_num(m.group(1))} Kč ({m.group(1)} €)'
    return re.sub(r'(?<![\d,])(\d+(?:,\d+)?) €', r, s)

def tr(src, dst, pairs, regex=(), kc=False):
    s = open(os.path.join(ROOT, src), encoding='utf-8').read()
    for pat, rep in regex:
        s, n = re.subn(pat, lambda m: rep, s, count=1, flags=re.S)
        assert n == 1, ('regex fehlt', src, pat)
    out = []
    missing = []
    for a, b in sorted(pairs, key=lambda p: -len(p[0])):
        if a not in s:
            missing.append(a); continue
        s = s.replace(a, f'\x00{len(out)}\x00'); out.append(b)
    assert not missing, (src, 'deutscher Text geändert, neu übersetzen:', missing)
    s = re.sub(r'\x00(\d+)\x00', lambda m: out[int(m.group(1))], s)
    if kc: s = add_kc(s).replace('</style>', '.grp li .p small{display:block;text-align:right;font-weight:400;color:var(--soft);font-size:13px}.hvp b{font-size:28px}</style>', 1)
    s = s.replace('<html', '<!-- Tự tạo bằng tools/cs_pages.py – đừng sửa tay -->\n<html', 1)
    open(os.path.join(ROOT, dst), 'w', encoding='utf-8').write(s)
    print('ok', dst)

T = lambda a, b: (f'>{a}<', f'>{b}<')   # Text genau zwischen zwei Tags
Q = lambda a, b: (f'"{a}"', f'"{b}"')   # Text in Anführungszeichen

INDEX = [
 ('<html lang="de">', '<html lang="cs">'),
 ('<link rel="canonical" href="https://cindysalon.at/">', '<link rel="canonical" href="https://cindysalon.at/cesky.html">'),
 ('<meta property="og:url" content="https://cindysalon.at/">', '<meta property="og:url" content="https://cindysalon.at/cesky.html">'),
 ('content="de_AT"', 'content="cs_CZ"'),
 ('<title>Nagelstudio Vyšší Brod ohne Termin – Nägel, Friseur & Massage | CindySalon</title>', '<title>Nehty, kadeřnictví a masáže Vyšší Brod – bez objednání | CindySalon</title>'),
 ('Ohne Termin · 7 Tage geöffnet · direkt an der Grenze: Nägel, Pediküre, Wimpern, Friseur, Massage &amp; HeadSpa in Vyšší Brod. Preise in Euro, gratis Parken.', 'Bez objednání · otevřeno 7 dní v týdnu: nehty, pedikúra, řasy, kadeřnictví, masáže a HeadSpa ve Vyšším Brodě. Parkování zdarma.'),
 ('Nägel, Wimpern, Friseur, Massage und HeadSpa – ohne Termin, täglich 8:30–20:00. Nur wenige Minuten von der österreichischen Grenze.', 'Nehty, řasy, kadeřnictví, masáže a HeadSpa – bez objednání, otevřeno každý den.'),
 ('Nagelstudio, Pediküre, Wimpern, Friseur, Massage, HeadSpa und Laser-Haarentfernung in Vyšší Brod an der österreichischen Grenze – ohne Termin, täglich geöffnet.', 'Nehtové studio, pedikúra, řasy, kadeřnictví, masáže, HeadSpa a laserová epilace ve Vyšším Brodě – bez objednání, otevřeno každý den.'),
 # Sprachumschalter
 ('<a href="./" lang="de" title="Deutsch" aria-current="true">DE</a><a href="cesky.html" lang="cs" hreflang="cs" title="Čeština">CZ</a>', '<a href="./" lang="de" hreflang="de" title="Deutsch">DE</a><a href="cesky.html" lang="cs" title="Čeština" aria-current="true">CZ</a>'),
 # Menü
 T('Aktionen', 'Akce'), T('Über uns', 'O nás'), T('Leistungen', 'Služby'), T('Galerie', 'Galerie'), T('Preise', 'Ceník'), T('Gutschein', 'Poukaz'), T('Termin', 'Objednání'),
 T('Bewertungen', 'Hodnocení'), T('FAQ', 'Dotazy'), T('Anfahrt & Zeiten', 'Kontakt'), ('>Anrufen<', '>Zavolat<'), ('</svg>Anrufen</a>', '</svg>Zavolat</a>'), ('</svg>Termin</a>', '</svg>Objednat</a>'),
 ('Winter-Aktionen ansehen', 'Zobrazit zimní akci'), T('Winter-Aktion', 'Zimní akce'), T('Mo–Do', 'Po–Čt'), ('aria-label="Schließen"', 'aria-label="Zavřít"'),
 # Hero
 T('Schön werden, ohne Termin.', 'Krása bez objednání.'),
 ('Nägel, Wimpern, Friseur, Massage und HeadSpa in Vyšší Brod – nur wenige Minuten von der österreichischen Grenze. Seit 2008 für Sie da – täglich geöffnet, auch sonntags und an Feiertagen.', 'Nehty, řasy, kadeřnictví, masáže a HeadSpa ve Vyšším Brodě. Jsme tu pro vás od roku 2008 – každý den, i v neděli a o svátcích.'),
 ('>Termin anfragen<', '>Poptat termín<'), T('Route planen', 'Naplánovat trasu'), ('4,3 von 5 aus 722 Google-Bewertungen', '4,3 z 5 podle 722 hodnocení na Googlu'),
 ('Blau-weiße Gel-Nägel aus unserem Salon', 'Modrobílé gelové nehty z našeho salonu'), ('French-Nägel in Weiß mit Strass und Blüten', 'Bílá francouzská manikúra s kamínky a květy'), Q('Rosen-Design in Rot und Schwarz', 'Červenočerný design s růžemi'),
 Q('Blonde Haarfarbe in unserem Salon', 'Blond barva z našeho salonu'), ('Nägel mit Herzen und Flammen in Rot und Weiß', 'Červenobílé nehty se srdíčky a plameny'), ('Orange Gel-Nägel', 'Oranžové gelové nehty'), Q('Mohnblumen-Nageldesign', 'Nehty s vlčími máky'),
 ('Pusteblumen-Design', 'Design s pampeliškami'), ('Locken nach dem Styling', 'Vlny po stylingu'), ('Flammen-Design', 'Design s plameny'),
 T('Geöffnet', 'Otevřeno'), ('>Heute 8:30 – 20:00<', '>Dnes 8:30 – 20:00<'), T('Mo – Fr', 'Po – Pá'), T('Sa – So', 'So – Ne'), T('Feiertage', 'Svátky'), T('geöffnet', 'otevřeno'),
 # Aktion
 ('href="rabatt.html"', 'href="sleva.html"'), ('img/ad-rabatt-maerz.jpg" alt="−10 % Montag bis Donnerstag von Jänner bis März', 'img/g19.webp" alt="Nehty z našeho salonu'), ('JÄNNER &amp; FEBRUAR ❄️', 'LEDEN AŽ BŘEZEN ❄️'),
 T('Montag bis Donnerstag auf alle Leistungen', 'Od pondělí do čtvrtka na všechny služby'), ('Kostenlos persönlichen Rabattcode holen und beim Bezahlen vorzeigen. Nicht an Feiertagen, nicht mit VIP-Karte kombinierbar.', 'Získejte zdarma osobní slevový kód a ukažte ho při placení. Neplatí o svátcích a nelze kombinovat s VIP kartou.'), T('Code holen →', 'Získat kód →'),
 # Über uns
 ('Über uns · seit 2008', 'O nás · od roku 2008'), ('Willkommen bei CindySalon BeautyCare', 'Vítejte v CindySalon BeautyCare'),
 ('Seit 2008 in Vyšší Brod – als erster Salon der Stadt. Heute ein Familienbetrieb mit großem Team, direkt hinter der österreichischen Grenze.', 'Ve Vyšším Brodě od roku 2008 – jako první salon ve městě. Dnes jsme rodinný podnik s velkým týmem.'),
 ('Bei uns kümmert sich die ganze Familie gemeinsam mit erfahrenen Nageldesignerinnen, Wimpernstylistinnen, Friseuren und Masseurinnen aus Vietnam und den Philippinen um Sie. Viele unserer Kundinnen und Kunden kommen aus Oberösterreich – aus Rohrbach, Freistadt, Bad Leonfelden und Linz – und schätzen, dass sie bei uns alles an einem Ort bekommen.', 'Stará se o vás celá rodina spolu se zkušenými nehtovými designérkami, lash stylistkami, kadeřníky a masérkami z Vietnamu a Filipín. Zákaznice a zákazníci k nám jezdí i z Horního Rakouska a oceňují, že u nás najdou všechno na jednom místě.'),
 ('Sie brauchen keinen Termin: Einfach vorbeikommen, kurz warten, und schon geht es los. Wir sind jeden Tag für Sie da, auch am Sonntag und an Feiertagen.', 'Nemusíte se objednávat: stačí přijít, chvilku počkat a jdeme na to. Jsme tu každý den, i v neděli a o svátcích.'),
 ('Nägel, Wimpern, Haare, Massage und HeadSpa unter einem Dach', 'Nehty, řasy, vlasy, masáže a HeadSpa pod jednou střechou'), ('Ihr Wunschdesign nach Foto – wir setzen es genau um', 'Design podle vaší fotky – uděláme ho přesně podle předlohy'), ('Faire Preise und Zahlung bar oder mit Karte', 'Férové ceny, platba hotově i kartou'), ('Wir sprechen Deutsch, Englisch und Tschechisch', 'Mluvíme česky, německy a anglicky'),
 ('Blick in unseren Salon in Vyšší Brod', 'Pohled do našeho salonu ve Vyšším Brodě'),
 # Warum
 ('Warum so viele aus Österreich zu uns kommen', 'Proč k nám zákaznice rády chodí'), T('Ohne Termin', 'Bez objednání'), ('Einfach vorbeikommen. Unser großes Team ist jeden Tag für Sie da.', 'Stačí přijít. Náš velký tým je tu pro vás každý den.'),
 T('7 Tage', '7 dní v týdnu'), ('Auch sonntags und an Feiertagen geöffnet – wenn andere Salons zu haben.', 'Otevřeno i v neděli a o svátcích – když mají jiné salony zavřeno.'), T('Faire Preise', 'Férové ceny'), ('Gel-Nägel ab 27 €, Wimpern ab 30 €, Damenschnitt ab 15 €.', 'Gelové nehty od 27 €, řasy od 30 €, dámský střih od 15 €.'),
 T('Alles an einem Ort', 'Vše na jednom místě'), ('Nägel, Wimpern, Haare und Massage – an einem Nachmittag erledigt.', 'Nehty, řasy, vlasy i masáž – hotovo za jedno odpoledne.'),
 # Leistungen
 T('Unsere Leistungen', 'Naše služby'), ('Von der schnellen Maniküre bis zur entspannenden Hot-Stone-Massage.', 'Od rychlé manikúry až po uvolňující masáž horkými kameny.'),
 ('Rote Mohnblumen-Nageldesign', 'Červené nehty s vlčími máky'), ('alt="Pediküre"', 'alt="Pedikúra"'), ('Wimpernverlängerung in unserem Salon', 'Prodloužení řas v našem salonu'), ('Blonde Haarfarbe im Salon', 'Blond barva v salonu'), ('alt="Massage"', 'alt="Masáž"'), ('alt="Asiatischer HeadSpa"', 'alt="Asijské HeadSpa"'), ('Laser-Haarentfernung am Bein', 'Laserová epilace nohou'),
 ('<span>Nägel & Design<', '<span>Nehty a design<'), ('<span>Pediküre & Fußpflege<', '<span>Pedikúra a péče o nohy<'), ('<span>Wimpernverlängerung<', '<span>Prodloužení řas<'), ('<span>Friseur Damen & Herren<', '<span>Kadeřnictví dámské i pánské<'), ('<span>Massage<', '<span>Masáže<'), ('<span>Asiatischer HeadSpa<', '<span>Asijské HeadSpa<'), ('<span>Laser-Haarentfernung<', '<span>Laserová epilace<'), ('small>ab ', 'small>od '),
 # Haarverlängerung
 T('Haarverlängerung mit Echthaar', 'Prodloužení pravými vlasy'), ('Haarverlängerung beim Einsetzen: blonde Echthaar-Strähnen, einzeln befestigt', 'Prodlužování vlasů: blond prameny pravých vlasů upevněné jeden po druhém'), ('Haarverlängerung vorher und nachher: von schulterlangem zu langem, glattem Haar', 'Prodloužení vlasů před a po: z délky po ramena na dlouhé rovné vlasy'),
 ('Mehr Länge und Volumen mit <b>Echthaar</b>. Wir setzen Strähne für Strähne ein und befestigen jede einzeln mit einem kleinen Gummiband – ganz ohne Kleber und ohne Keratin.', 'Větší délka a objem díky <b>pravým vlasům</b>. Vlasy nasazujeme pramen po prameni a každý upevníme malou gumičkou – bez lepidla a bez keratinu.'),
 ('</b> pro Strähne <small>', '</b> za pramen <small>'), ('inklusive Echthaar und Einsetzen, z. B. 100 Strähnen = 400 €<', 'včetně pravých vlasů a nasazení, např. 100 pramenů = 400 €<'), ('wenn Sie Ihre eigenen Haarsträhnen mitbringen<', 'pokud si přinesete vlastní prameny<'),
 ('Wie viele Strähnen Sie brauchen, hängt von Ihrem Haar und der gewünschten Länge ab. Schicken Sie uns am besten ein Foto per WhatsApp.', 'Kolik pramenů potřebujete, záleží na vašich vlasech a požadované délce. Nejlépe nám pošlete fotku přes WhatsApp.'),
 ('?text=Hallo%20CindySalon%2C%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20Haarverl%C3%A4ngerung.', '?text=Dobr%C3%BD%20den%2C%20m%C3%A1m%20z%C3%A1jem%20o%20prodlou%C5%BEen%C3%AD%20vlas%C5%AF%20(Haarverl%C3%A4ngerung).'), ('Foto per WhatsApp schicken', 'Poslat fotku přes WhatsApp'),
 # Galerie
 T('Aus unserem Salon', 'Z našeho salonu'), ('Fotos unserer Arbeiten – seitlich wischen', 'Fotky naší práce – posouvejte do strany'), ('Unser Salon in Vyšší Brod – viele Plätze, kurze Wartezeit', 'Náš salon ve Vyšším Brodě – hodně míst, krátké čekání'), ('Unser Team bei der Arbeit', 'Náš tým při práci'),
 ('Winter-Nägel in Eisblau mit Schneeflocke und 3D-Blüte', 'Zimní ledově modré nehty s vločkou a 3D květem'), ('Babyboomer-Nägel mit Blätter-Design und Gold-Glitzer', 'Nehty babyboomer s lístky a zlatými třpytkami'), ('Klare Stiletto-Nägel mit Opal-Flakes', 'Průhledné stiletto nehty s opálovými vločkami'), ('Lange Nägel in Blau und Weiß mit Glitzer', 'Dlouhé modrobílé nehty s třpytkami'),
 ('Stiletto-Nägel mit French in Rot, Blau und Silber', 'Stiletto nehty s francií v červené, modré a stříbrné'), ('Wimpernverlängerung vorher und nachher', 'Prodloužení řas před a po'), ('Balayage in Kupfer – vorher und nachher', 'Měděná balayage – před a po'), ('Bob-Haarschnitt in kräftigem Rot', 'Bob v syté červené'), ('Rosen-Design rot-schwarz', 'Červenočerný design s růžemi'), ('alt="Wimpern vorher und nachher"', 'alt="Řasy před a po"'),
 ('Lila Marmor-Nägel', 'Fialové mramorované nehty'), ('alt="Mohnblumen-Nägel"', 'alt="Nehty s vlčími máky"'), ('Musterbrett mit Nagelfarben', 'Vzorník barev na nehty'), ('Alle Fotos zeigen echte Arbeiten unseres Teams. Mehr auf Facebook und Instagram: CindySalon Vyssi Brod.', 'Na všech fotkách je skutečná práce našeho týmu. Více na Facebooku a Instagramu: CindySalon Vyssi Brod.'),
 # Preise
 T('Preisliste', 'Ceník'), ('Faire Preise – oft deutlich günstiger als in Österreich. Alle Preise in Euro, „ab“-Preise richten sich nach Länge und Aufwand.', 'Ceny v korunách i v eurech (1 € = 25 Kč). Ceny „od“ záleží na délce a náročnosti.'), ('5 von 5 Sternen', '5 z 5 hvězdiček'), ('Dauert halb so lang wie in Österreich und kostet ca. ein Drittel.', 'Trvá to polovinu času co v Rakousku a stojí asi třetinu.'), ('– Marion P., Google-Bewertung', '– Marion P., hodnocení na Googlu, přeloženo z němčiny'),
 ('Zahlung bar oder mit Karte. Gutscheine erhältlich – ein schönes Geschenk.', 'Platba hotově nebo kartou. Nabízíme i dárkové poukazy.'),
 # Gutschein
 T('Geschenkidee', 'Tip na dárek'), T('Gutschein verschenken', 'Darujte poukaz'), ('Ein Gutschein von CindySalon ist das perfekte Geschenk – zum Geburtstag, zum Valentinstag oder einfach so. Die Beschenkte sucht sich selbst aus, worauf sie Lust hat.', 'Poukaz do CindySalonu je skvělý dárek – k narozeninám, na Valentýna nebo jen tak. Obdarovaná si sama vybere, na co má chuť.'),
 ('Betrag frei wählbar', 'Částku si zvolíte sami'), ('Einlösbar für alle Leistungen: Nägel, Pediküre, Wimpern, Friseur, Massage, HeadSpa, Kosmetik', 'Platí na všechny služby: nehty, pedikúra, řasy, kadeřnictví, masáže, HeadSpa, kosmetika'), ('Erhältlich im Salon (bar oder mit Karte) oder online ab 30 €', 'K dostání v salonu (hotově i kartou) nebo online od 30 €'), ('>Gutschein online kaufen<', '>Koupit online (stránka v němčině)<'),
 ('Jänner bis März: −10 % von Montag bis Donnerstag', 'Leden až březen: sleva 10 % od pondělí do čtvrtka'), ('Auf alle Leistungen, 01.01.–31.03.2027. Einfach kostenlos ', 'Na všechny služby, 1. 1. – 31. 3. 2027. Zdarma si '), ('persönlichen Rabattcode holen', 'vyžádejte osobní slevový kód'), (' und beim Bezahlen vorzeigen. Nicht an Feiertagen, nicht mit VIP-Karte kombinierbar.</div>', ' a ukažte ho při placení. Neplatí o svátcích a nelze kombinovat s VIP kartou.</div>'), ('Geschenkgutschein von CindySalon BeautyCare', 'Dárkový poukaz CindySalon BeautyCare'),
 # Termin
 T('Termin – optional', 'Termín – nepovinné'), T('Lieber mit Termin?', 'Chcete raději termín?'), ('Bei uns brauchen Sie keinen Termin – kommen Sie einfach vorbei. Wenn Sie unter der Woche lieber zu einer festen Uhrzeit kommen möchten, senden Sie uns hier Ihren Wunschtermin. <b>Am Wochenende und an Feiertagen: einfach vorbeikommen, ganz ohne Termin.</b>', 'Objednávat se nemusíte – stačí přijít. Pokud chcete přijít ve všední den na určitou hodinu, pošlete nám zde požadovaný termín. <b>O víkendu a o svátcích: prostě přijďte, bez objednání.</b>'),
 ('<b>Mo–Fr ab 19:00 Uhr?</b> Wenn Sie nach 19:00 Uhr zu uns kommen möchten, buchen Sie bitte vorab einen Termin – so können wir uns bestmöglich um Sie kümmern. Natürlich können Sie auch dann ohne Termin vorbeikommen.', '<b>Po–Pá po 19:00?</b> Pokud chcete přijít po 19. hodině, objednejte se prosím předem – budeme se vám moci lépe věnovat. Přijít můžete samozřejmě i bez objednání.'),
 ('Wir melden uns so schnell wie möglich telefonisch oder per Nachricht und bestätigen Ihren Termin. Erst mit unserer Bestätigung ist der Termin fix.', 'Co nejdříve se vám ozveme telefonicky nebo zprávou a termín potvrdíme. Termín platí až po našem potvrzení.'), ('Lieber sofort? Rufen Sie an: ', 'Chcete to hned? Zavolejte: '),
 ('<label>Name<', '<label>Jméno<'), ('<label>Telefon<', '<label>Telefon<'), ('placeholder="+43 …"', 'placeholder="+420 …"'), ('<label class="full">Leistung<', '<label class="full">Služba<'), ('<option value="">Bitte wählen</option>', '<option value="">Vyberte</option>'),
 ('<option>Nägel (Maniküre, Gel, Design)</option>', '<option value="Nägel (Maniküre, Gel, Design)">Nehty (manikúra, gel, design)</option>'), ('<option>Pediküre / Fußpflege</option>', '<option value="Pediküre / Fußpflege">Pedikúra</option>'), ('<option>Wimpernverlängerung</option>', '<option value="Wimpernverlängerung">Prodloužení řas</option>'), ('<option>Friseur Damen</option>', '<option value="Friseur Damen">Dámské kadeřnictví</option>'), ('<option>Friseur Herren</option>', '<option value="Friseur Herren">Pánské kadeřnictví</option>'), ('<option>Haarfarbe / Strähnen</option>', '<option value="Haarfarbe / Strähnen">Barvení / melír</option>'), ('<option>Massage</option>', '<option value="Massage">Masáž</option>'), ('<option>Gesichtsbehandlung</option>', '<option value="Gesichtsbehandlung">Ošetření pleti</option>'), ('<option>Permanent Make-up</option>', '<option value="Permanent Make-up">Permanentní make-up</option>'), ('<option>Laser-Haarentfernung</option>', '<option value="Laser-Haarentfernung">Laserová epilace</option>'), ('<option>Mehrere Leistungen</option>', '<option value="Mehrere Leistungen">Více služeb</option>'),
 ('<label>Wunschdatum<', '<label>Datum<'), ('<label>Uhrzeit<', '<label>Čas<'), ('Rabattcode oder Nachricht hinzufügen ', 'Přidat slevový kód nebo zprávu '), ('>(optional)<', '>(nepovinné)<'), ('<span>Rabattcode ', '<span>Slevový kód '), ('<span>Nachricht ', '<span>Zpráva '), ('z. B. WINTER10', 'např. WINTER10'), ('z. B. 2 Personen, Wunschdesign, Länge der Haare, Volumen 3D …', 'např. 2 osoby, design, délka vlasů, objem 3D …'),
 ('<b>Termine Montag bis Freitag, 8:30 – 19:00 Uhr.</b> Am Wochenende und an Feiertagen kommen Sie einfach ohne Termin vorbei. Ihre Anfrage öffnet sich als fertige Nachricht – Sie müssen sie nur noch absenden.', '<b>Termíny od pondělí do pátku, 8:30 – 19:00.</b> O víkendu a o svátcích prostě přijďte bez objednání. Poptávka se otevře jako hotová zpráva – stačí ji odeslat.'),
 ('Ich habe die <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutzhinweise</a> gelesen und verstanden.', 'Přečetl(a) jsem si <a href="ochrana-udaju.html" target="_blank" rel="noopener">informace o ochraně osobních údajů</a> a rozumím jim.'), ('Ja, schicken Sie mir künftige Aktionen und Rabatte von CindySalon per WhatsApp (freiwillig, jederzeit abbestellbar).', 'Ano, posílejte mi akce a slevy CindySalonu přes WhatsApp (dobrovolné, kdykoli lze zrušit).'), ('>Per WhatsApp senden<', '>Poslat přes WhatsApp<'), ('>Per SMS senden<', '>Poslat jako SMS<'),
 # Bewertungen
 T('Das sagen unsere Kunden', 'Co říkají naši zákazníci'), ('Echte Google-Bewertungen unserer Kundinnen.', 'Skutečná hodnocení z Googlu, většinou v původní němčině.'), ('<p>aus 722 Google-Bewertungen</p>', '<p>722 hodnocení na Googlu</p>'), ('>Bewertungen lesen<', '>Číst hodnocení<'), ('>Bewertung schreiben<', '>Napsat hodnocení<'),
 ('Unsere neuesten Facebook-Beiträge. Beim Laden werden Daten an Facebook (Meta) übertragen.', 'Naše nejnovější příspěvky na Facebooku. Při načtení se přenášejí data do Facebooku (Meta).'), ('locale=de_DE', 'locale=cs_CZ'), ('>Beiträge laden<', '>Načíst příspěvky<'), ('CindySalon auf Facebook', 'CindySalon na Facebooku'), ('Neueste Fotos & Angebote', 'Nejnovější fotky a nabídky'), ('>Auf Facebook ansehen<', '>Zobrazit na Facebooku<'),
 # FAQ (HTML + JSON-LD + Chat)
 T('Häufige Fragen', 'Časté dotazy'), ('Schnelle Antworten – oder fragen Sie unten rechts unseren Assistenten.', 'Rychlé odpovědi – nebo se zeptejte našeho asistenta vpravo dole.'),
 ('Brauche ich einen Termin?', 'Musím se objednat?'), ('Nein. Bei uns können Sie ohne Termin vorbeikommen – täglich, auch am Wochenende. Wer von Montag bis Freitag lieber zu einer festen Uhrzeit kommen möchte, schickt uns über das Terminformular eine Anfrage per WhatsApp oder SMS. Mo–Fr ab 19:00 Uhr empfehlen wir einen Termin. Am Wochenende und an Feiertagen einfach ohne Termin kommen.', 'Ne. Můžete přijít bez objednání – každý den, i o víkendu. Kdo chce přijít od pondělí do pátku na určitou hodinu, pošle nám poptávku přes formulář (WhatsApp nebo SMS). Po–Pá po 19:00 doporučujeme se objednat. O víkendu a o svátcích prostě přijďte.'),
 ('Wann haben Sie geöffnet?', 'Kdy máte otevřeno?'), ('Montag bis Freitag 8:30 – 20:00 Uhr, Samstag und Sonntag 8:00 – 20:00 Uhr – auch an Feiertagen. 24.12. und 31.12.: 8:30 – 16:00 Uhr. 25.12. und 1.1.: 11:00 – 18:00 Uhr.', 'Pondělí až pátek 8:30 – 20:00, sobota a neděle 8:00 – 20:00 – i o svátcích. 24. 12. a 31. 12.: 8:30 – 16:00. 25. 12. a 1. 1.: 11:00 – 18:00.'),
 ('Was kostet eine Maniküre oder Gel-Nägel?', 'Kolik stojí manikúra nebo gelové nehty?'), ('Basic Maniküre 8 €, Maniküre mit Lackieren 13 €. Gel- oder Acrylnägel (Pulver) Neumodellage 27 €, Auffüllen 25 €. Alle Preise finden Sie in unserer Preisliste.', 'Základní manikúra 8 €, manikúra s lakováním 13 €. Gelové nebo akrylové nehty: nová modeláž 27 €, doplnění 25 €. Všechny ceny najdete v ceníku.'),
 ('Kann ich in Euro und mit Karte bezahlen?', 'Můžu platit kartou?'), ('Ja. Alle Preise sind in Euro angegeben. Sie können bar oder mit Karte bezahlen (Visa, Mastercard und weitere Karten, auch kontaktlos mit dem Handy).', 'Ano. Platit můžete hotově nebo kartou (Visa, Mastercard a další, i bezkontaktně mobilem). Ceny najdete v korunách i v eurech (1 € = 25 Kč).'),
 ('Wo finde ich den Salon und gibt es Parkplätze?', 'Kde salon najdu a dá se tam zaparkovat?'), ('Studánecká 438, 382 73 Vyšší Brod – nur wenige Minuten hinter der Grenze. Mit dem Auto ca. 20 Min. von Bad Leonfelden, 30 Min. von Rohrbach und Freistadt, 40 Min. von Linz. Kostenlose Parkplätze direkt vor dem Eingang – achten Sie auf die großen grünen Schilder „Cindy Salon“.', 'Studánecká 438, 382 73 Vyšší Brod. Parkování zdarma přímo před vchodem – hledejte velké zelené cedule „Cindy Salon“.'),
 ('Am Wochenende oder an Feiertagen einen Termin buchen?', 'Dá se objednat na víkend nebo svátek?'), ('Am Wochenende, an österreichischen Feiertagen sowie am 24.12. und 31.12. nehmen wir keine Terminanfragen an. Kommen Sie an diesen Tagen einfach ohne Termin vorbei.', 'O víkendu, o rakouských svátcích a 24. 12. a 31. 12. termíny nepřijímáme. V tyto dny prostě přijďte bez objednání.'),
 ('Kann ich einen Gutschein kaufen?', 'Můžu koupit dárkový poukaz?'), ('Ja – im Salon (bar oder mit Karte) oder online auf cindysalon.at/gutschein.html (ab 30 €, Überweisung). Der Betrag ist frei wählbar und für alle Leistungen gültig.', 'Ano – v salonu (hotově nebo kartou) nebo online na cindysalon.at/gutschein.html (od 30 €, převodem, stránka je v němčině). Částku si zvolíte a poukaz platí na všechny služby.'),
 ('Wie kann ich einen Termin absagen oder verschieben?', 'Jak můžu termín zrušit nebo přesunout?'), ('Schreiben Sie uns einfach per WhatsApp oder rufen Sie an: +420 774 181 963 oder +420 732 578 888.', 'Napište nám přes WhatsApp nebo zavolejte: +420 774 181 963 nebo +420 732 578 888.'),
 ('Womit machen Sie Haarverlängerungen?', 'Čím prodlužujete vlasy?'), ('Mit Echthaar. Die Strähnen werden einzeln mit kleinen Gummibändern befestigt, ohne Kleber und ohne Keratin. Der Preis ist 4 € pro Strähne, inklusive Haar und Einsetzen, z. B. 100 Strähnen = 400 €. Wenn Sie Ihre eigenen Haarsträhnen mitbringen, kostet es 2 € pro Strähne.', 'Pravými vlasy. Prameny upevňujeme jeden po druhém malými gumičkami, bez lepidla a bez keratinu. Cena je 4 € za pramen včetně vlasů a nasazení, např. 100 pramenů = 400 €. Pokud si přinesete vlastní prameny, stojí to 2 € za pramen.'),
 # Besuch
 T('Besuchen Sie uns', 'Navštivte nás'), T('Öffnungszeiten', 'Otevírací doba'), ('24.12. & 31.12.: 8:30 – 16:00 · 25.12. & 1.1.: 11:00 – 18:00', '24. 12. a 31. 12.: 8:30 – 16:00 · 25. 12. a 1. 1.: 11:00 – 18:00'), T('Anfahrt', 'Kudy k nám'), ('Vyšší Brod, Tschechien', 'Vyšší Brod'), ('Fahrzeiten ca. mit dem Auto. Kostenlose Parkplätze direkt vor dem Salon.', 'Přibližná doba jízdy autem. Parkování zdarma přímo před salonem.'), T('Kontakt', 'Kontakt'), ('>Auf Google Maps öffnen<', '>Otevřít v Google Maps<'), T('So finden Sie uns', 'Jak nás poznáte'),
 ('Cindy Salon Beauty Care – Außenansicht, Studánecká 438, Vyšší Brod', 'Cindy Salon Beauty Care – pohled zvenku, Studánecká 438, Vyšší Brod'), ('Cindy Salon – Friseur & Nails, Eingang mit Parkplatz', 'Cindy Salon – vchod s parkovištěm'), ('Cindy Salon Beauty Care und Cindy Massage & Spa', 'Cindy Salon Beauty Care a Cindy Massage & Spa'), ('Die großen grünen Schilder „Cindy Salon“ – Parkplätze direkt vor dem Eingang.', 'Velké zelené cedule „Cindy Salon“ – parkoviště přímo před vchodem.'),
 ('<a href="impressum.html">Impressum</a> · <a href="datenschutz.html">Datenschutz</a>', '<a href="impressum.html">Impressum (německy)</a> · <a href="ochrana-udaju.html">Ochrana osobních údajů</a>'),
 # Preisliste (JS)
 ('["Nägel",[[', '["Nehty",[['), Q('Basic Maniküre', 'Základní manikúra'), Q('Maniküre mit Lackieren', 'Manikúra s lakováním'), Q('Maniküre mit Shellack', 'Manikúra s gel lakem (Shellac)'), Q('Gel-Lack', 'gel lak'), Q('Gel- / Acrylnägel Neumodellage', 'Gelové / akrylové nehty – nová modeláž'), Q('Gel- / Acrylnägel Auffüllen', 'Gelové / akrylové nehty – doplnění'), Q('Gel oder Acryl (Pulver) · Natur, Farbe, Babyboomer', 'gel nebo akryl (pudr) · přírodní, barva, babyboomer'), Q('Glitter, French, Metallic', 'Třpytky, francie, metalické'), Q('Hand Design', 'Ruční malování'), Q('pro Finger', 'za prst'), Q('Ablösen', 'Odstranění'),
 ('["Pediküre & Fußpflege",', '["Pedikúra a péče o nohy",'), Q('Basic Pediküre', 'Základní pedikúra'), Q('Medizinische Fußpflege', 'Medicinální pedikúra'), Q('ohne Lack', 'bez laku'), Q('mit Lack', 's lakem'),
 ('["Wimpern",', '["Řasy",'), Q('Klassisch 1:1', 'Klasické 1:1'), Q('Volumen 2D', 'Objem 2D'), Q('Volumen 3D–4D', 'Objem 3D–4D'), Q('Volumen 5D–7D', 'Objem 5D–7D'), Q('Volumen 8D–10D', 'Objem 8D–10D'), Q('Neu / Auffüllen', 'nové / doplnění'),
 ('["Friseur Damen",', '["Dámské kadeřnictví",'), Q('Haarschnitt', 'Střih'), Q('kurz / lang', 'krátké / dlouhé'), Q('Waschen, Schneiden, Föhnen', 'Mytí, střih, foukaná'), Q('Waschen, Föhnen', 'Mytí, foukaná'), Q('Farbe', 'Barvení'), Q('Strähnen', 'Melír'), Q('Keratin Behandlung', 'Keratinová péče'), Q('Haarverlängerung', 'Prodloužení vlasů'), Q('pro Strähne, inkl. Echthaar', 'za pramen, včetně pravých vlasů'), Q('pro Strähne, eigenes Haar mitgebracht', 'za pramen, s vlastními vlasy'), Q('Mit Olaplex', 'S Olaplexem'),
 ('["Friseur Herren",', '["Pánské kadeřnictví",'), Q('Haarschnitt mit Waschen', 'Střih s mytím'), Q('Mit Bart rasieren', 'S holením vousů'), Q('Mit Musterrasur', 'S vyholeným vzorem'),
 ('["Massage & HeadSpa",', '["Masáže a HeadSpa",'), Q('Aromaölmassage', 'Aromaterapeutická olejová masáž'), Q('Kräutermassage', 'Bylinková masáž'), Q('Hot Stone Massage', 'Masáž horkými kameny'), Q('60 / 90 Min · Ganzkörper', '60 / 90 min · celé tělo'), Q('Rücken- oder Fußmassage', 'Masáž zad nebo nohou'), Q('30 Min', '30 min'), Q('60 Min', '60 min'), Q('HeadSpa & Haarpflege', 'HeadSpa a péče o vlasy'), Q('HeadSpa mit Nacken & Schultern', 'HeadSpa s masáží šíje a ramen'),
 ('["Gesicht & Kosmetik",', '["Pleť a kosmetika",'), Q('Gesichtsbehandlung', 'Ošetření pleti'), ('["Permanent Make-up",', '["Permanentní make-up",'), Q('Augenbrauen', 'Obočí'), Q('Lidstrich', 'Oční linky'), Q('Lippen', 'Rty'), Q('Auffüllen', 'Doplnění'),
 ('["Laser Haarentfernung",', '["Laserová epilace",'), Q('Achseln', 'Podpaží'), Q('Arme komplett', 'Celé paže'), Q('Unterschenkel', 'Lýtka'), Q('Oberschenkel', 'Stehna'), Q('Beine komplett', 'Celé nohy'), Q('Bikinizone', 'Třísla (bikiny)'), Q('Rücken komplett', 'Celá záda'), Q('Body komplett', 'Celé tělo'),
 ('${ab?"ab ":""}${esc(fmt(p))}', '${ab?"od ":""}${esc(fmt(p)).replace(" ("," <small>(").replace(" €)"," €)</small>")}'), (' von 5 Sternen</span>', ' z 5 hvězdiček</span>'), ('return [x.text_de,x.author,x.note,x.stars]', 'return [x.text_de,x.author,"",x.stars]'), ('="aus "+m.google_count+" Google-Bewertungen"', '=m.google_count+" hodnocení na Googlu"'),
 Q('Nägel, Wimpern, Friseur', ''), Q('Nägel & Pediküre', ''), Q('Nägel · aus dem Niederländischen übersetzt', ''),
 # Formular-Meldungen
 ('An Feiertagen nehmen wir keine Termine an – kommen Sie einfach ohne Termin vorbei. Bitte wählen Sie einen anderen Tag.', 'O rakouských svátcích termíny nepřijímáme – prostě přijďte bez objednání. Pro termín vyberte jiný den.'), ('Am Wochenende brauchen Sie keinen Termin – kommen Sie einfach vorbei (8:00 – 20:00 Uhr). Für einen Termin wählen Sie bitte Montag bis Freitag.', 'O víkendu se objednávat nemusíte – prostě přijďte (8:00 – 20:00). Pro termín vyberte pondělí až pátek.'),
 ('Dieser Code ist leider ungültig.', 'Tento kód bohužel neplatí.'), ('Dieser Code ist nicht mehr aktiv.', 'Tento kód už není aktivní.'), ('Dieser Code gilt noch nicht.', 'Tento kód zatím neplatí.'), ('Dieser Code ist leider abgelaufen.', 'Platnost kódu bohužel vypršela.'), ('Dieser Code wurde bereits vollständig eingelöst.', 'Tento kód už byl využit.'), ('Code wird geprüft…', 'Kontroluji kód…'), ('✓ Code gültig: ', '✓ Kód platí: sleva '), ('+off+" Rabatt"+', '+off+'), ('" (bis "', '" (do "'), ('. Bitte beim Bezahlen im Salon nennen.', '. Ukažte ho prosím při placení v salonu.'), ('Code konnte nicht geprüft werden.', 'Kód se nepodařilo ověřit.'), ('Code wird im Salon geprüft.', 'Kód ověříme v salonu.'),
 # Nachricht ans Studio: Tschechisch, Leistung zusätzlich auf Deutsch fürs Team
 ('"Hallo CindySalon, ich möchte gerne einen Termin anfragen:\\n"', '"Dobrý den, mám zájem o termín (Terminanfrage):\\n"'), ('"Name: "+v("name")', '"Jméno: "+v("name")'), ('"\\nLeistung: "+v("leistung")+"\\nDatum: "+dt+"\\nUhrzeit: "', '"\\nSlužba: "+f.elements.leistung.selectedOptions[0].textContent+" ("+v("leistung")+")\\nDatum: "+dt+"\\nČas: "'), ('"\\nRabattcode: "', '"\\nSlevový kód: "'), ('"\\nNachricht: "', '"\\nZpráva: "'), ('"\\nDanke!"', '"\\nDěkuji!"'), ('nachricht:v("nachricht"),aktionen', 'nachricht:("[Tschechisch] "+v("nachricht")).trim(),aktionen'),
 ('["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"]', '["Neděle","Pondělí","Úterý","Středa","Čtvrtek","Pátek","Sobota"]'), ('isOpen?"Geöffnet":"Heute "', 'isOpen?"Otevřeno":"Dnes "'), ('?"ab "+t2', '?"od "+t2'), ('"geschlossen"', '"zavřeno"'), ('textContent="Heute "', 'textContent="Dnes "'), ('<span>ca. ${m} Min.</span>', '<span>asi ${m} min</span>'),
 ('aria-label="Schnellkontakt"', 'aria-label="Rychlý kontakt"'), ('?text=Hallo%20CindySalon%2C%20ich%20m%C3%B6chte%20gerne%20einen%20Termin%20anfragen.', '?text=Dobr%C3%BD%20den%2C%20m%C3%A1m%20z%C3%A1jem%20o%20term%C3%ADn%20(Termin).'),
 # Chat
 ('Fragen? Chat mit unserem Assistenten öffnen', 'Dotazy? Otevřít chat s asistentem'), ('<b>Fragen? Chat</b><small>Preise · Zeiten · Anfahrt</small>', '<b>Dotazy? Chat</b><small>Ceny · otevírací doba</small>'), ('Hallo! 👋 Fragen zu Preisen oder Öffnungszeiten? Ich antworte sofort.', 'Dobrý den! 👋 Dotaz na ceny nebo otevírací dobu? Odpovím hned.'), ('aria-label="Hinweis schließen"', 'aria-label="Zavřít"'), ('CindySalon Assistent', 'Asistent CindySalon'), ('Antwortet sofort – auch auf Englisch & Tschechisch', 'Odpovídá hned a česky'), ('Ihre Frage, z. B. Preis Pediküre', 'Váš dotaz, např. cena pedikúry'), ('<button>Senden</button>', '<button>Poslat</button>'),
 ('>WhatsApp schreiben<', '>Napsat na WhatsApp<'), ('Unsere Preise – ', 'Naše ceny – '), ('Kommen Sie gerne ohne Termin vorbei! <a href="#preise">Alle Preise ansehen</a>', 'Přijďte klidně bez objednání! <a href="#preise">Celý ceník</a>'), ('>Route in Google Maps<', '>Trasa v Google Maps<'), ('>Zum Terminformular<', '>K formuláři<'), ('Unsere komplette Preisliste finden Sie hier: <a href="#preise">Preise ansehen</a>', 'Celý ceník najdete zde: <a href="#preise">Zobrazit ceník</a>'),
 ('Hallo! 😊 Wie kann ich helfen? Fragen Sie z. B. nach Preisen, Öffnungszeiten oder der Anfahrt.', 'Dobrý den! 😊 Jak můžu pomoct? Zeptejte se třeba na ceny nebo otevírací dobu.'), ('Gerne! Wir freuen uns auf Ihren Besuch. 💅', 'Rádo se stalo! Těšíme se na vás. 💅'), ('Das kann ich leider nicht sicher beantworten. Unser Team hilft Ihnen gerne persönlich weiter:', 'Na to bohužel neumím s jistotou odpovědět. Náš tým vám rád pomůže osobně:'),
 ("['Brauche ich einen Termin?','Öffnungszeiten','Preis Gel-Nägel','Preis Pediküre','Wimpern Preise','Anfahrt & Parken','Kartenzahlung?']", "['Musím se objednat?','Otevírací doba','Cena gelových nehtů','Cena pedikúry','Ceny řas','Kde parkovat?','Platba kartou?']"), ('>Terminformular</a>', '>formulář</a>'), ('Bitte ankreuzen, dann wird Ihre Nachricht gesendet.', 'Zaškrtněte prosím, pak se zpráva odešle.'), ('✅ Anfrage zusätzlich per WhatsApp senden', '✅ Poslat poptávku i přes WhatsApp'),
 ('Hallo! 👋 Ich bin der KI-Assistent von CindySalon. Fragen Sie mich alles zu Preisen, Leistungen, Öffnungszeiten oder Anfahrt – ganz einfach in Ihren eigenen Worten.', 'Dobrý den! 👋 Jsem AI asistent CindySalonu. Ptejte se na ceny, služby, otevírací dobu nebo cestu k nám – klidně vlastními slovy.'),
]
INDEX_RE = [
 (r'const fmt=v=>.*?;\n', '''const kc=x=>{const n=parseFloat(String(x).replace(",","."))*25;return (n%1?n.toFixed(2).replace(".",","):String(n)).replace(/\\B(?=(\\d{3})+(?!\\d))/g,"\\u00a0")};
const fmt=v=>{const a=typeof v==="number"?[v%1?v.toFixed(2).replace(".",","):String(v)]:v.split(" / ");return a.map(kc).join(" / ")+" Kč ("+a.join(" / ")+" €)"};
'''),
 (r'<p style="margin-top:14px;font-size:15px">Nur wenige Minuten über die Grenze.*?</p>\n', ''),
 (r'const topics=\[.*?\n\];', r'''const topics=[
[/prodlouzeni vlas|prodluz|pramen|gumick|pravy.* vlas|prave vlas/,[8]],
[/objedn|termin|rezerv|zrusit|presunout/,[0,7]],
[/otevr|otevir|hodin|kdy|nedel|sobot|vikend|vecer|dnes/,[1]],
[/svatk|svatek|vanoc|silvestr|novy rok|24 12|31 12|velikonoc/,[5,1]],
[/plat|kartou|hotov|visa|mastercard|korun/,[3]],
[/kde |adres|parkov|cesta|hranic|najdu/,[4]],
[/poukaz|darek|darkov/,[6]],
];'''),
 (r'const syn=\{.*?\};', "const syn={neht:'nehty',gel:'gelove',manik:'manikura',ras:'rasy',pedik:'pedikura',vlas:'strih',kader:'strih',strih:'strih',ostrih:'strih',barv:'barveni',melir:'melir',masaz:'masaz',head:'headspa',plet:'osetreni',oblicej:'osetreni',laser:'podpazi cele lytka',epil:'podpazi cele lytka',oboci:'oboci',rty:'rty',vous:'vousu',holen:'vousu',pansk:'panske',damsk:'damske',keratin:'keratinova'};"),
 (r'const isPrice=/.*?/\.test\(n\);', r'const isPrice=/cen|kolik|stoji|euro|price/.test(n);'),
 (r"\['was','kostet','preis'.*?\]\.includes\(w\)", "['kolik','stoji','cena','ceny','cenu','cenik','jak','dlouho','mate','muzu','pro','prosim','dobry','den','bych','chtela','chtel','jsou','vase']" + '.includes(w)'),
 (r"if\(/\^ \*\(hallo\|hi\|servus\|gruss\|guten\)/", "if(/^ *(ahoj|dobry|zdravim)/"),
 (r'if\(/danke/', 'if(/dekuj|diky/'),
]

RABATT = [
 ('<html lang="de">', '<html lang="cs">'), ('<link rel="canonical" href="https://cindysalon.at/rabatt.html">', '<link rel="canonical" href="https://cindysalon.at/sleva.html">'),
 ('−10 % Rabattcode holen – CindySalon BeautyCare', 'Slevový kód 10 % – CindySalon BeautyCare'), ('Jänner bis März bei CindySalon in Vyšší Brod: Montag bis Donnerstag −10 % auf alle Leistungen (außer Feiertage). Jetzt kostenlos persönlichen Rabattcode holen.', 'Leden až březen v CindySalonu ve Vyšším Brodě: od pondělí do čtvrtka sleva 10 % na všechny služby (kromě svátků). Získejte zdarma osobní slevový kód.'),
 ('<header><a href="/">', '<header><a href="cesky.html">'), ('<b>DE</b> | <a href="sleva.html" lang="cs" hreflang="cs" style="font:inherit;letter-spacing:0;text-decoration:underline">Česky</a>', '<a href="rabatt.html" lang="de" hreflang="de" style="font:inherit;letter-spacing:0;text-decoration:underline">Deutsch</a> | <b>CZ</b>'),
 T('−10 % von Montag bis Donnerstag', 'Sleva 10 % od pondělí do čtvrtka'), ('Von <b>Jänner bis März 2027</b> bekommen Sie bei CindySalon von Montag bis Donnerstag <b>10 % Rabatt auf alle Leistungen</b> (nicht an Feiertagen). Holen Sie sich jetzt kostenlos Ihren persönlichen Code – per E-Mail oder WhatsApp.', 'Od <b>ledna do března 2027</b> máte v CindySalonu od pondělí do čtvrtka <b>slevu 10 % na všechny služby</b> (kromě svátků). Získejte zdarma svůj osobní kód.'),
 T('alle Leistungen', 'všechny služby'), T('Mo–Do', 'Po–Čt'), T('ohne Termin', 'bez objednání'), T('Code anfordern', 'Získat kód'), ('<label>Ihr Name<', '<label>Vaše jméno<'), ('(Code kommt per E-Mail)', '(kód přijde i e-mailem, v němčině)'), ('(optional – für Aktionen per WhatsApp oder wenn Sie keine E-Mail angeben)', '(nepovinné – pro akce přes WhatsApp, nebo když neuvedete e-mail)'), ('<label>Handy / WhatsApp ', '<label>Mobil / WhatsApp '), ('placeholder="+43 …"', 'placeholder="+420 …"'),
 ('Ja, schicken Sie mir künftige Aktionen und exklusive Rabatte von CindySalon per E-Mail bzw. WhatsApp (freiwillig, jederzeit abbestellbar).', 'Ano, posílejte mi akce a slevy CindySalonu e-mailem nebo přes WhatsApp (dobrovolné, kdykoli lze zrušit).'), ('Rabattcode holen', 'Získat slevový kód'),
 ('Gültig 01.01.–31.03.2027, Montag bis Donnerstag (außer an Feiertagen), für alle Leistungen. Den Code beim Bezahlen an der Kasse vorzeigen.', 'Platí 1. 1. – 31. 3. 2027, od pondělí do čtvrtka (kromě svátků), na všechny služby. Kód ukažte při placení na pokladně.'), ('Nicht mit der VIP-Karte kombinierbar. Ein Code pro Person.', 'Nelze kombinovat s VIP kartou. Jeden kód na osobu.'), ('Wir verwenden Ihre Angaben nur für diesen Rabattcode (und für Aktionen, falls Sie das angekreuzt haben). Details: <a href="datenschutz.html">Datenschutz</a>.', 'Vaše údaje použijeme jen pro tento slevový kód (a pro akce, pokud jste to zaškrtli). Podrobnosti: <a href="ochrana-udaju.html">Ochrana osobních údajů</a>.'),
 ('Bitte Ihren Namen angeben.', 'Zadejte prosím své jméno.'), ('Bitte E-Mail oder Handynummer angeben.', 'Zadejte prosím e-mail nebo mobil.'), ('Bitte eine gültige E-Mail-Adresse angeben.', 'Zadejte prosím platný e-mail.'), ('Bitte eine gültige Handynummer angeben.', 'Zadejte prosím platné číslo mobilu.'), ('Wird erstellt …', 'Vytvářím …'), ('Die Aktion ist beendet.', 'Akce už skončila.'), ('Gerade sehr viele Anfragen – bitte in ein paar Minuten nochmal.', 'Právě je hodně požadavků – zkuste to prosím za pár minut.'), ('Das hat leider nicht geklappt. Bitte rufen Sie uns an: ', 'To se bohužel nepovedlo. Zavolejte nám prosím: '), ('Keine Verbindung. Bitte später erneut versuchen.', 'Žádné připojení. Zkuste to prosím později.'),
 ('Hallo CindySalon, mein persönlicher Rabattcode für −10 % (Mo–Do außer Feiertage, 01.01.–31.03.2027): ', 'Dobrý den, můj osobní slevový kód CindySalon (Rabattcode) na 10 % (Po–Čt kromě svátků, 1. 1. – 31. 3. 2027): '), ('" – Name: "', '" – jméno: "'), ('"Ihr Code":"Geschafft!"', '"Váš kód":"Hotovo!"'), ('Sie sind schon angemeldet – hier ist Ihr persönlicher Code:', 'Už jste přihlášeni – tady je váš osobní kód:'), ('Ihr persönlicher Rabattcode:', 'Váš osobní slevový kód:'), ('−10 % Mo–Do', '−10 % Po–Čt'),
 ('Gültig 01.01.–31.03.2027 · Montag bis Donnerstag · nicht an Feiertagen · alle Leistungen · nicht mit VIP-Karte kombinierbar', 'Platí 1. 1. – 31. 3. 2027 · od pondělí do čtvrtka · kromě svátků · všechny služby · nelze kombinovat s VIP kartou'), ('Wir haben Ihnen den Code auch per E-Mail geschickt. ', 'Kód jsme vám poslali i e-mailem. '), ('Speichern Sie den Code am besten in WhatsApp – dann haben Sie ihn beim Bezahlen immer dabei. Zeigen Sie den Code einfach beim Bezahlen an der Kasse vor.', 'Nejlépe si ho uložte do WhatsAppu, ať ho máte při placení po ruce. Na pokladně ho stačí ukázat.'), ('Code per WhatsApp speichern', 'Uložit přes WhatsApp'), ('>Per SMS<', '>Přes SMS<'), ('>Drucken<', '>Vytisknout<'), ('Kein Termin nötig – einfach vorbeikommen. <a href="/#besuch">Anfahrt & Öffnungszeiten</a>', 'Objednávat se nemusíte – stačí přijít. <a href="cesky.html#besuch">Kontakt a otevírací doba</a>'),
]

PRIV_BODY = '''<h1>Ochrana osobních údajů</h1>
<p>Stav k 31. 12. 2026. Zde se dozvíte, jaké údaje zpracováváme, když používáte tento web, a jaká máte práva.</p>
<h2>Správce</h2>
<p><b>Cindy Salon s.r.o.</b>, Kanovnická 377/7, 370 01 České Budějovice, IČO 06214142<br>E-mail: <a href="mailto:cindysalonbeauty@gmail.com">cindysalonbeauty@gmail.com</a> · Telefon: +420 732 578 888</p>
<h2>Poptávka termínu</h2>
<p>Když poptáte termín přes formulář nebo v chatu, uložíme jméno, telefonní číslo, službu, požadované datum a čas, počet osob, případně slevový kód a vaši zprávu a také IP adresu. Tyto údaje potřebujeme, abychom poptávku vyřídili a odpověděli vám; IP adresa slouží k ochraně před zneužitím. Poptávka se zobrazí v našem kalendáři. Pokud navíc zaškrtnete „akce přes WhatsApp“, uložíme tento souhlas s datem a občas vám pošleme nabídku (čl. 6 odst. 1 písm. a GDPR). Odhlásit se můžete kdykoli krátkou zprávou.</p>
<p>Právní základ: čl. 6 odst. 1 písm. b GDPR (poptávka a smlouva), u IP adresy písm. f (oprávněný zájem na bezpečnosti). Do zprávy prosím nepište údaje o zdraví – proberte je s námi raději osobně.</p>
<h2>WhatsApp, SMS a telefon</h2>
<p>Po kliknutí na „Poslat přes WhatsApp“ nebo „Poslat jako SMS“ uložíme vaši poptávku a otevřeme hotovou zprávu. Samotná zpráva se přenese, až ji ve WhatsAppu nebo SMS odešlete. U WhatsAppu zpracovává vaše údaje podle vlastních pravidel také Meta (WhatsApp Ireland Ltd.). Místo toho nám můžete zavolat.</p>
<h2>Chat s AI asistentem</h2>
<p>V chatu odpovídá umělá inteligence, ne člověk. Vaše zprávy se kvůli odpovědi předávají poskytovateli Anthropic. Ukládáme dotazy, odpovědi, náhodné číslo relace a IP adresu, abychom vyřídili poptávky, zlepšili odpovědi a zabránili zneužití. Právní základ: čl. 6 odst. 1 písm. b a f GDPR.</p>
<h2>Poukaz a slevový kód</h2>
<p>Při objednávce poukazu ukládáme jméno, e-mail, částku a na přání jméno obdarované osoby. Pro slevový kód ukládáme jméno a e-mail nebo telefonní číslo. Právní základ: čl. 6 odst. 1 písm. b GDPR, u účetních dokladů písm. c. Reklamu dostanete jen tehdy, když to zvlášť zaškrtnete (písm. a). Odhlásit se můžete kdykoli: přes odkaz pro odhlášení nebo krátkou zprávou.</p>
<h2>Počítání návštěv bez cookies</h2>
<p>Počítáme zobrazení stránek, abychom web zlepšovali: zobrazená stránka, odkud přicházíte (např. Google), jazyk, země, typ zařízení a kliknutí na kontaktní tlačítka. Z IP adresy a označení prohlížeče se vypočítá kód, který se každý den mění; samotnou IP adresu přitom neukládáme. Právní základ: čl. 6 odst. 1 písm. f GDPR.</p>
<p>Nepoužíváme reklamní ani analytické cookies. V paměti prohlížeče si jen do zavření karty pamatujeme technické věci, například probíhající chat nebo to, že jste zavřeli upozornění.</p>
<h2>Příspěvky z Facebooku</h2>
<p>Příspěvky z Facebooku se načtou, až když kliknete na „Načíst příspěvky“. Meta Platforms Ireland Ltd. pak získá mimo jiné vaši IP adresu a může ukládat cookies. Právní základ: váš souhlas (písm. a).</p>
<h2>Kdo pro nás údaje zpracovává</h2>
<ul>
<li><b>GitHub</b> (USA): provozuje web a technicky přitom zpracovává IP adresu</li>
<li><b>Supabase</b>: databáze, server ve Frankfurtu</li>
<li><b>n8n</b> (Německo): automatická upozornění</li>
<li><b>Google</b>: e-mail a kalendář</li>
<li><b>Anthropic</b>: odpovědi AI v chatu</li>
</ul>
<p>U některých poskytovatelů se údaje mohou dostat do USA. Základem je EU-US Data Privacy Framework nebo standardní smluvní doložky EU. Vaše údaje neprodáváme.</p>
<h2>Jak dlouho údaje uchováváme</h2>
<p>Údaje uchováváme jen tak dlouho, jak je pro daný účel potřeba. Účetní a daňové doklady uchováváme po zákonnou dobu. Na vaše přání údaje smažeme dříve, pokud tomu nebrání zákon.</p>
<h2>Vaše práva</h2>
<p>Máte právo na přístup, opravu, výmaz, omezení zpracování, přenositelnost údajů a právo vznést námitku. Souhlas můžete kdykoli odvolat do budoucna. Stačí nám napsat na <a href="mailto:cindysalonbeauty@gmail.com">cindysalonbeauty@gmail.com</a>.</p>
<p>Můžete si také stěžovat u dozorového úřadu: v Česku u Úřadu pro ochranu osobních údajů (<a href="https://uoou.gov.cz" rel="noopener">uoou.gov.cz</a>), v Rakousku u Datenschutzbehörde (<a href="https://www.dsb.gv.at" rel="noopener">dsb.gv.at</a>).</p>
<p>Bez jména a telefonního čísla nemůžeme poptávku termínu vyřídit. Vždy ale můžete přijít bez objednání a bez uvedení údajů.</p>
<p style="margin-top:36px"><a href="cesky.html">← Úvodní stránka</a> · <a href="impressum.html">Impressum (německy)</a></p>
</main></body></html>'''

def main():
    tr('index.html', 'cesky.html', INDEX, INDEX_RE, kc=True)
    tr('rabatt.html', 'sleva.html', RABATT)
    import hashlib
    de = open(os.path.join(ROOT, 'datenschutz.html'), encoding='utf-8').read()
    h = hashlib.md5(de[de.index('<h1>'):].encode()).hexdigest()
    assert h == PRIV_HASH, ('datenschutz.html geändert: PRIV_BODY anpassen, dann PRIV_HASH =', h)
    tr('datenschutz.html', 'ochrana-udaju.html', [
        ('<html lang="de-AT">', '<html lang="cs">'), ('<title>Datenschutz |', '<title>Ochrana osobních údajů |'),
        ('Welche Daten CindySalon bei Terminanfrage, Chat, Gutschein und Rabattcode verarbeitet und welche Rechte Sie haben.', 'Jaké údaje CindySalon zpracovává při poptávce termínu, v chatu, u poukazu a slevového kódu a jaká máte práva.'),
        ('<link rel="canonical" href="https://cindysalon.at/datenschutz.html">', '<link rel="canonical" href="https://cindysalon.at/ochrana-udaju.html">'),
        ('<a class="top" href="./">', '<a class="top" href="cesky.html">'),
        ('<b>Deutsch</b> | <a href="ochrana-udaju.html" lang="cs" hreflang="cs">Česky</a>', '<a href="datenschutz.html" lang="de" hreflang="de">Deutsch</a> | <b>Česky</b>'),
    ], [(r'<h1>.*</html>', PRIV_BODY)])

PRIV_HASH = '0a99812c4e482d27de03471d8aee33fb'
if __name__ == '__main__':
    main()
