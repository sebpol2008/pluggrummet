// Svenska 2, kapitel 1–6.
(function () {
  const { T, fig, flow, timeline, cards } = window.LH;
  const INK = 'var(--ink)', N = 'var(--muted)';

  function retorik() {
    return `<svg viewBox="0 0 320 230" role="img" aria-label="Retorikens tre medel">
      <path d="M160 30 L290 200 L30 200 Z" fill="color-mix(in srgb, var(--accent) 10%, transparent)" stroke="${N}" stroke-width="2"/>
      <circle cx="160" cy="30" r="26" fill="var(--accent)"/>${T(160, 35, 'Ethos', { size: 12, weight: 700, fill: 'var(--accent-ink)' })}
      <circle cx="290" cy="200" r="26" fill="var(--kemi)"/>${T(290, 205, 'Logos', { size: 12, weight: 700, fill: '#0e1320' })}
      <circle cx="30" cy="200" r="26" fill="var(--fysik)"/>${T(30, 205, 'Pathos', { size: 11, weight: 700, fill: '#0e1320' })}
      ${T(160, 72, 'trovärdighet', { size: 11, fill: N })}${T(262, 158, 'fakta och logik', { size: 11, fill: N, anchor: 'end' })}${T(58, 158, 'känslor', { size: 11, fill: N, anchor: 'start' })}
      ${T(160, 140, 'Övertyga', { size: 15, weight: 700 })}</svg>`;
  }
  function sprakträd() {
    const box = (x, y, t, c, w = 84) => `<rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="28" rx="8" fill="color-mix(in srgb, ${c} 30%, var(--surface))" stroke="${c}" stroke-width="1.6"/>${T(x, y + 4, t, { size: 11, weight: 700 })}`;
    const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${N}" stroke-width="1.6"/>`;
    const O = 'var(--accent)', V = 'var(--kemi)';
    return `<svg viewBox="0 0 450 190" role="img" aria-label="De nordiska språkens släktträd">
      ${line(225, 40, 110, 96)}${line(225, 40, 330, 96)}${line(110, 110, 50, 156)}${line(110, 110, 145, 156)}${line(330, 110, 238, 156)}${line(330, 110, 322, 156)}${line(330, 110, 404, 156)}
      ${box(225, 28, 'Urnordiska', 'var(--muted)', 100)}${box(110, 100, 'Östnordiska', O, 100)}${box(330, 100, 'Västnordiska', V, 100)}
      ${box(50, 168, 'Svenska', O)}${box(145, 168, 'Danska', O)}${box(238, 168, 'Norska', V)}${box(322, 168, 'Isländska', V)}${box(404, 168, 'Färöiska', V)}</svg>`;
  }
  Object.assign(window.LEARN_FIG, {
    's-struktur': () => fig(flow([{ t: 'Rubrik', s: 'visar ämnet' }, '→', { t: 'Inledning', s: 'bakgrund, syfte, frågeställning', c: 'var(--accent)' }, '→', { t: 'Avhandling', s: 'flera stycken, olika perspektiv, källor', c: 'var(--kemi)' }, '→', { t: 'Avslutning', s: 'sammanfattning och slutsats', c: 'var(--fysik)' }, '→', { t: 'Källförteckning' }]), 'Så är en utredande text eller ett PM uppbyggt. Varje del har en tydlig uppgift.'),
    's-kallkritik': () => fig(cards([{ t: 'Äkthet', s: 'Är källan det den utger sig för att vara?', c: 'var(--accent)' }, { t: 'Tid', s: 'Är informationen aktuell för din fråga?', c: 'var(--kemi)' }, { t: 'Beroende', s: 'Är det en förstahandskälla, eller bygger den på andra?', c: 'var(--fysik)' }, { t: 'Tendens', s: 'Har källan ett intresse av att vinkla sanningen?', c: 'var(--svenska)' }]), 'Källkritikens fyra kriterier. Ställ frågorna till varje källa du använder.'),
    's-retorik': () => fig(retorik(), 'Retorikens tre medel. Ett bra tal använder alla tre: talaren är trovärdig, argumenten är logiska och publiken berörs.'),
    's-tal': () => fig(flow([{ t: '1. Inledning', s: 'fånga publiken', c: 'var(--accent)' }, '→', { t: '2. Bakgrund', s: 'vad det gäller' }, '→', { t: '3. Tes', s: 'vad du tycker', c: 'var(--fysik)' }, '→', { t: '4. Argument', s: 'med belägg', c: 'var(--kemi)' }, '→', { t: '5. Motargument', s: 'som du bemöter' }, '→', { t: '6. Avslutning', s: 'upprepa tesen, uppmana', c: 'var(--accent)' }]), 'Disposition för ett argumenterande tal.'),
    's-epoker': () => fig(timeline([{ when: '1700-talet', t: 'Upplysningen', s: 'Förnuft och kritik. Voltaire: Candide (1759).', c: 'var(--accent)' }, { when: 'ca 1790–1850', t: 'Romantiken', s: 'Känsla, natur och fantasi. Goethe, Mary Shelley: Frankenstein (1818).', c: 'var(--svenska)' }, { when: 'ca 1850–1890', t: 'Realismen', s: 'Vardag och samhällskritik. Flaubert, Ibsen: Ett dockhem (1879), Strindberg: Röda rummet (1879).', c: 'var(--kemi)' }, { when: 'sent 1800-tal', t: 'Naturalismen', s: 'Arv och miljö styr människan. Zola.', c: 'var(--muted)' }, { when: '1900-talet', t: 'Modernismen', s: 'Nya former, fri vers. Kafka: Förvandlingen (1915), Edith Södergran.', c: 'var(--fysik)' }]), 'De viktigaste epokerna i Svenska 2. Varje epok är delvis en reaktion mot den föregående.'),
    's-analys': () => fig(cards([{ t: 'Tema', s: 'Vad handlar texten om på djupet? (t.ex. ensamhet, makt)', c: 'var(--accent)' }, { t: 'Motiv', s: 'Konkreta, återkommande bilder eller situationer', c: 'var(--kemi)' }, { t: 'Berättarperspektiv', s: 'Vem berättar? Jag-berättare eller tredjeperson?', c: 'var(--fysik)' }, { t: 'Miljö och personer', s: 'Var, när, och hur beskrivs personerna?', c: 'var(--svenska)' }, { t: 'Språk och stil', s: 'Bildspråk, stilfigurer, ordval', c: 'var(--muted)' }, { t: 'Epok och tid', s: 'Hur passar texten in i sin tid?', c: 'var(--accent)' }]), 'Verktygslåda för litteraturanalys. Välj de verktyg som passar texten och din fråga.'),
    's-sprakhistoria': () => fig(timeline([{ when: 'ca 200–800', t: 'Urnordiska', s: 'Gemensamt språk i Norden. Skrevs med runor.', c: 'var(--muted)' }, { when: 'ca 800–1225', t: 'Runsvenska', s: 'Vikingatiden. Runstenar.', c: 'var(--fysik)' }, { when: 'ca 1225–1526', t: 'Fornsvenska', s: 'Latinska bokstäver. Landskapslagar. Många lågtyska lånord via hansan.', c: 'var(--kemi)' }, { when: '1526–ca 1730', t: 'Äldre nysvenska', s: 'Nya testamentet på svenska 1526 och Gustav Vasas bibel 1541.', c: 'var(--accent)' }, { when: 'ca 1730–1900', t: 'Yngre nysvenska', s: 'Franska lånord. Språket blir mer likt dagens.', c: 'var(--svenska)' }, { when: '1900-talet –', t: 'Nusvenska', s: 'Stavningsreformen 1906 (hvad → vad). Engelska lånord.', c: 'var(--accent)' }]), 'Svenskans perioder. Gränserna är ungefärliga, men årtalen 1526 och 1906 är viktiga att kunna.'),
    's-trad': () => fig(sprakträd(), 'De nordiska språkens släktskap. Svenska, danska och norska ligger så nära varandra att de kallas grannspråk. Finska tillhör en helt annan språkfamilj.'),
    's-variation': () => fig(cards([{ t: 'Dialekt', s: 'Knuten till en plats (skånska, gotländska)', c: 'var(--accent)' }, { t: 'Sociolekt', s: 'Knuten till en social grupp eller ett yrke', c: 'var(--kemi)' }, { t: 'Etnolekt', s: 'Påverkad av andra modersmål, ofta i flerspråkiga miljöer', c: 'var(--fysik)' }, { t: 'Kronolekt', s: 'Knuten till en ålder eller generation', c: 'var(--svenska)' }, { t: 'Idiolekt', s: 'En persons helt egna sätt att tala', c: 'var(--muted)' }]), 'Olika sorters språklig variation. Alla talar flera varianter och byter beroende på situation.')
  });

  window.LEARN['Svenska 2'] = {
    0: {
      minutes: 11,
      why: 'Den utredande texten (och PM:et) är den texttyp du skriver mest i Svenska 2, och den används i högre studier och arbetsliv. Här lär du dig exakt vad varje del ska innehålla.',
      sections: [
        { h: 'Vad är en utredande text?', body: 'En [[utredande text]] undersöker en fråga och belyser den från **flera håll**. Målet är att ge läsaren en saklig och allsidig bild, inte att övertyga.\n\nJämför med en [[argumenterande text]], som driver en åsikt (en tes).\n\nExempel på utredande texter är **PM** (promemoria), rapporter och utredningar. I Svenska 2 skriver man ofta utifrån ett källhäfte.', fig: 's-struktur' },
        { h: 'Inledningen', body: 'Inledningen har fyra delar. Alla behövs:\n\n1. **Bakgrund:** presentera ämnet och varför det är aktuellt.\n2. **[[Syfte]]:** varför texten skrivs och för vem. ”Syftet med detta PM är att …”\n3. **[[Frågeställning]]:** exakt vad texten ska ta reda på. ”Frågeställningen är: …”\n4. **Källor:** gärna vad texten bygger på. ”PM:et bygger på …”\n\nUtan syfte och frågeställning vet läsaren inte vad texten ska svara på. Det är det vanligaste felet i inledningar.' },
        { h: 'Avhandlingen', body: '[[Avhandlingen]] är huvuddelen. Här undersöker du frågan.\n\n- Dela in texten i **stycken** där varje stycke handlar om en sak.\n- Börja varje stycke med en [[kärnmening]] som säger vad stycket handlar om.\n- Ta upp **olika perspektiv**, till exempel för- och nackdelar.\n- Använd **källor** för att stödja det du skriver, och jämför dem med varandra.\n- Använd [[sambandsord]] som visar hur tankarna hänger ihop: *däremot, därför, dessutom, å andra sidan*.' },
        { h: 'Avslutningen', body: 'Avslutningen knyter ihop texten:\n\n- **Sammanfatta** kort det viktigaste från avhandlingen.\n- **Dra en slutsats** som svarar på frågeställningen.\n- **Ta inte upp ny fakta** här.\n\nEn bra avslutning börjar ofta med en formulering som ”Sammanfattningsvis …” eller ”Det som framkommit är …”.' },
        { h: 'Att använda källor', body: 'När du använder andras texter måste läsaren se vad som kommer från dig och vad som kommer från källan.\n\n- **[[Referat]]:** återge innehållet **med egna ord**.\n- **[[Citat]]:** återge exakta ord inom citattecken. Används när formuleringen är viktig.\n- **[[Referatmarkörer|referatmarkör]]** visar att det är källans tanke: *”Enligt Eva Ek …”, ”Ek menar att …”, ”I artikeln hävdar …”*.\n- **[[Källhänvisning]]:** skriv var informationen kommer från, till exempel (Ek, 2025).\n- **[[Källförteckning]]:** en lista över alla källor sist i texten.\n\nAtt använda andras text utan att ange källa är [[plagiat]], och det räknas som fusk.' },
        { h: 'Källkritik', body: 'Alla källor är inte lika pålitliga. [[Källkritik]] betyder att granska källorna. Det finns fyra kriterier:\n\n- **[[Äkthet]]:** är källan den den utger sig för att vara?\n- **[[Tid]]:** är informationen aktuell?\n- **[[Beroende]]:** är det en förstahandskälla eller bygger den på andra?\n- **[[Tendens]]:** har källan ett intresse av att vinkla informationen?\n\nI en utredande text kan du gärna skriva om källornas trovärdighet: ”Det bör påpekas att artikeln är skriven av en elevorganisation som är emot förbudet.”', fig: 's-kallkritik' },
        { h: 'Språk och stil', body: 'En utredande text ska vara **saklig**:\n\n- Skriv **neutralt**, utan ”jag tycker” i avhandlingen.\n- Undvik talspråk och slang: *”asså”, ”typ”, ”jättebra”*.\n- Var **tydlig och konkret**. Förklara svåra begrepp.\n- Variera meningarnas längd.\n\n**Exempel:**\n\n- ✗ *”Mobilförbud är typ jättedumt.”*\n- ✓ *”Kritiker menar att ett mobilförbud kan försvåra elevernas skolarbete (Yusuf, 2025).”*' }
      ],
      examples: [
        { q: 'Gör om den här meningen till saklig stil med en referatmarkör: ”Alla vet ju att sociala medier är dåligt för unga.”', a: '1. Ta bort ”alla vet ju” (det är inte sant och inte sakligt).\n2. Lägg till en källa med referatmarkör.\n\n**Förslag:** *”Enligt Ungdomsbarometern Syd (2025) uppger 46 procent av de unga som använder sociala medier mer än fem timmar per dag att de ofta sover dåligt.”*' },
        { q: 'Vad är skillnaden mellan referat och citat? Ge exempel på båda.', a: '**Referat** (egna ord): *Kuratorn Maria Holm menar att det är jämförelsen med andra, snarare än tiden, som får unga att må dåligt.*\n\n**Citat** (exakta ord): *”Det som skaver är jämförelsen”, säger kuratorn Maria Holm.*\n\nBåda behöver källhänvisning.' },
        { q: 'Skriv en frågeställning och ett syfte till ett PM om läxor i gymnasiet.', a: '**Syfte:** *Syftet med detta PM är att ge skolans elevråd ett underlag inför diskussionen om läxpolicy.*\n\n**Frågeställning:** *Vilka för- och nackdelar finns med läxor i gymnasieskolan?*\n\nFrågeställningen är en fråga som texten ska kunna besvara med hjälp av källorna.' }
      ],
      mistakes: [
        'Att glömma **syfte och frågeställning** i inledningen.',
        'Att skriva ”jag tycker” i avhandlingen. Texten ska vara saklig.',
        'Att bara räkna upp vad källorna säger utan att **jämföra** dem.',
        'Att ta upp ny fakta i avslutningen.',
        'Att använda källor utan **källhänvisning**. Det räknas som plagiat.'
      ],
      summary: [
        'En utredande text belyser en fråga från flera håll, sakligt.',
        'Inledning: bakgrund, syfte, frågeställning och gärna källor.',
        'Avhandling: stycken med kärnmeningar, olika perspektiv och källor.',
        'Avslutning: sammanfattning och slutsats, ingen ny fakta.',
        'Referat med egna ord, citat med exakta ord. Alltid källhänvisning.',
        'Källkritik: äkthet, tid, beroende, tendens.'
      ],
      terms: {
        'utredande text': 'En text som undersöker en fråga sakligt och från flera håll, till exempel ett PM.',
        'argumenterande text': 'En text som driver en åsikt och vill övertyga läsaren, till exempel en debattartikel.',
        'syfte': 'Varför texten skrivs och för vem. Skrivs i inledningen.',
        'frågeställning': 'Den fråga texten ska besvara. Skrivs i inledningen och besvaras i avslutningen.',
        'avhandlingen': 'Huvuddelen i en utredande text, där frågan undersöks.',
        'kärnmening': 'Den första meningen i ett stycke, som säger vad stycket handlar om.',
        'sambandsord': 'Ord som visar hur meningar och tankar hänger ihop, till exempel därför, däremot och dessutom.',
        'referat': 'Att med egna ord återge vad en källa säger.',
        'citat': 'Att återge en källas exakta ord inom citattecken.',
        'referatmarkör': 'Ord som visar att det är en källas tanke, till exempel ”enligt X” eller ”X menar att”.',
        'källhänvisning': 'En hänvisning i texten till var informationen kommer från, till exempel (Ek, 2025).',
        'källförteckning': 'En lista över alla källor som används, sist i texten.',
        'plagiat': 'Att använda någon annans text eller idéer utan att ange källan.',
        'källkritik': 'Att granska hur pålitlig en källa är.',
        'äkthet': 'Källkritiskt kriterium: är källan verkligen den den utger sig för att vara?',
        'tid': 'Källkritiskt kriterium: är informationen aktuell och hur långt efter händelsen skrevs den?',
        'beroende': 'Källkritiskt kriterium: är källan en förstahandskälla eller bygger den på andra källor?',
        'tendens': 'Källkritiskt kriterium: har källan ett intresse av att vinkla informationen?'
      }
    },
    1: {
      minutes: 10,
      why: 'Att kunna argumentera och övertyga behöver du i skolan, på jobbet och i samhället. I Svenska 2 håller du ett argumenterande tal och analyserar andras argumentation.',
      sections: [
        { h: 'Argumentation', body: 'En argumenterande text eller ett tal består av:\n\n- **[[Tes]]:** det påstående du vill övertyga om. ”Skoldagen bör börja senare.”\n- **[[Argument]]:** skäl för tesen. ”Tonåringar behöver mer sömn.”\n- **[[Belägg]]:** stöd för argumentet, till exempel fakta, statistik eller exempel. ”Forskning visar att …”\n- **[[Motargument]]:** skäl som talar emot tesen.\n- **Bemötande:** du förklarar varför motargumentet inte håller.\n\nGenom att ta upp och bemöta motargument visar du att du har tänkt igenom frågan. Det gör dig mer trovärdig.' },
        { h: 'Retorikens tre medel', body: '[[Retorik]] är läran om hur man övertygar. Redan Aristoteles beskrev tre medel:\n\n- **[[Ethos]]:** talarens **trovärdighet**. ”Jag har jobbat som sjuksköterska i tio år.”\n- **[[Logos]]:** **fakta och logik**. ”70 procent av eleverna sover mindre än åtta timmar.”\n- **[[Pathos]]:** **känslor**. ”Tänk dig att vakna klockan sex varje morgon, helt utmattad.”\n\nEtt bra tal blandar alla tre.', fig: 's-retorik' },
        { h: 'Den retoriska arbetsprocessen', body: 'Klassisk retorik delar in arbetet med ett tal i steg:\n\n1. **Förberedelse:** vem är publiken och vad är syftet?\n2. **Finna stoff:** samla argument och belägg.\n3. **Ordna:** gör en disposition.\n4. **Formulera:** välj ord och stilfigurer.\n5. **Minnas:** öva in talet, gärna med stödord.\n6. **Framföra:** röst, kroppsspråk och ögonkontakt.\n\nHur du framför talet är lika viktigt som vad du säger.' },
        { h: 'Talets disposition', body: 'Ett argumenterande tal har ofta den här ordningen:\n\n1. **Inledning:** fånga publiken med en fråga, en berättelse eller ett överraskande faktum.\n2. **Bakgrund:** vad frågan gäller.\n3. **Tes:** säg tydligt vad du tycker.\n4. **Argument** med belägg, gärna det starkaste sist.\n5. **Motargument** som du bemöter.\n6. **Avslutning:** upprepa tesen och avsluta med en uppmaning eller något att minnas.', fig: 's-tal' },
        { h: 'Språkliga knep', body: 'Några stilfigurer gör talet mer slagkraftigt:\n\n- **[[Retorisk fråga]]:** en fråga som inte ska besvaras. ”Vill vi verkligen ha det så?”\n- **[[Upprepning]] (anafor):** samma ord i början av flera meningar. ”Vi vill … Vi kräver … Vi ska …”\n- **[[Tretal]]:** tre saker i rad. ”Lugnare, gladare och smartare elever.”\n- **[[Kontrast]]:** ställ två saker mot varandra. ”Inte mer stress, utan mer sömn.”\n- **Metafor och liknelse:** bilder som gör talet levande.' },
        { h: 'Argumentationsfel', body: 'Ibland används argument som låter övertygande men är ohederliga. Lär dig känna igen dem:\n\n- **[[Personangrepp]]:** man attackerar personen i stället för argumentet. ”Hon är för ung för att förstå.”\n- **[[Halmgubbe]]:** man förvränger motståndarens åsikt och argumenterar mot den förvrängda versionen.\n- **Falsk generalisering:** man drar stora slutsatser från ett enstaka exempel.\n- **Cirkelresonemang:** slutsatsen används som argument. ”Det är bra, för det är inte dåligt.”' }
      ],
      examples: [
        { q: 'Vilket retoriskt medel används? ”Som läkare har jag sett hundratals unga med sömnbrist.”', a: '1. Talaren hänvisar till sitt yrke och sin erfarenhet.\n2. Det bygger trovärdighet.\n\n**Svar:** ethos.' },
        { q: 'Skriv en tes, ett argument med belägg och ett bemött motargument om att skolmaten bör vara gratis även i gymnasiet.', a: '**Tes:** Skolmaten bör vara gratis i gymnasiet.\n\n**Argument med belägg:** Elever som äter lunch orkar koncentrera sig bättre. Flera undersökningar visar att hungriga elever presterar sämre.\n\n**Motargument och bemötande:** Vissa menar att det blir för dyrt. Men om eleverna lyckas bättre i skolan sparar samhället pengar på sikt.' },
        { q: 'Vilket argumentationsfel? ”Klimataktivisterna vill att vi ska sluta äta all mat och bo i grottor.”', a: '1. Motståndarnas åsikt förvrängs till något orimligt.\n2. Sedan blir det lätt att argumentera mot den.\n\n**Svar:** halmgubbe.' }
      ],
      mistakes: [
        'Att ha argument utan **belägg**. Ett påstående behöver stöd.',
        'Att hoppa över motargumenten. Då verkar du ensidig.',
        'Att bara använda pathos. Utan fakta blir talet lätt att avfärda.',
        'Att ha en otydlig tes som publiken inte uppfattar.',
        'Att läsa innantill utan ögonkontakt när man framför talet.'
      ],
      summary: [
        'Tes, argument med belägg, motargument och bemötande.',
        'Ethos (trovärdighet), logos (logik) och pathos (känslor).',
        'Arbetsprocessen: förbered, samla, ordna, formulera, öva, framför.',
        'Disposition: inledning, bakgrund, tes, argument, motargument, avslutning.',
        'Stilfigurer: retorisk fråga, upprepning, tretal, kontrast.',
        'Känn igen argumentationsfel som personangrepp och halmgubbe.'
      ],
      terms: {
        'tes': 'Det huvudpåstående man vill övertyga om.',
        'argument': 'Ett skäl som stödjer tesen.',
        'belägg': 'Det som stödjer ett argument, till exempel fakta, statistik eller exempel.',
        'motargument': 'Ett skäl som talar emot tesen.',
        'retorik': 'Läran om hur man talar och skriver för att övertyga.',
        'ethos': 'Att övertyga genom sin trovärdighet, till exempel kunskap eller erfarenhet.',
        'logos': 'Att övertyga med fakta och logiska resonemang.',
        'pathos': 'Att övertyga genom att väcka känslor.',
        'retorisk fråga': 'En fråga som inte kräver svar utan ska få publiken att tänka.',
        'upprepning': 'Att upprepa samma ord eller fras för att förstärka. I början av meningar kallas det anafor.',
        'tretal': 'Att räkna upp tre saker i rad, vilket låter fullständigt och är lätt att minnas.',
        'kontrast': 'Att ställa två motsatser mot varandra för att förstärka budskapet.',
        'personangrepp': 'Argumentationsfel: att attackera personen i stället för argumentet.',
        'halmgubbe': 'Argumentationsfel: att förvränga motståndarens åsikt och argumentera mot den förvrängda versionen.'
      }
    },
    2: {
      minutes: 10,
      why: 'Litteraturen speglar hur människor tänkte i olika tider. När du känner till epokerna förstår du texterna bättre, och du kan jämföra dem i analyser.',
      sections: [
        { h: 'Varför läsa äldre litteratur?', body: 'Litteratur från olika tider visar hur människor har sett på världen, kärlek, makt och samhället. Många frågor är desamma i dag.\n\nLitteraturhistorien delas in i [[epoker|epok]]. Varje epok har typiska idéer och stildrag, och ofta är en ny epok en **reaktion** mot den förra.', fig: 's-epoker' },
        { h: 'Upplysningen (1700-talet)', body: 'Under [[upplysningen]] trodde man på **förnuftet**. Med vetenskap och logik skulle människan kunna förstå världen och förbättra samhället.\n\n- Man kritiserade kyrkans och kungens makt.\n- Man skrev ofta **satir**, alltså texter som driver med samhällets fel.\n\n**Viktigt verk:** Voltaires *Candide* (1759), en satir där huvudpersonen tror att allt är bra trots att han råkar ut för katastrof efter katastrof.' },
        { h: 'Romantiken (ca 1790–1850)', body: '[[Romantiken]] var en reaktion mot upplysningens förnuftstro. Nu var **känslor, natur och fantasi** viktigast.\n\n- Den storslagna naturen och det övernaturliga lockade.\n- Konstnären sågs som ett geni.\n- Intresse för folksagor och det egna landets historia.\n\n**Verk:** Goethes *Den unge Werthers lidanden* (1774), som räknas som förromantik, och Mary Shelleys *Frankenstein* (1818).' },
        { h: 'Realismen (ca 1850–1890)', body: '[[Realismen]] ville skildra verkligheten **som den är**. I stället för hjältar och övernaturligt skildrades vanliga människor och samhällsproblem.\n\n- Detaljerade miljöbeskrivningar.\n- **Samhällskritik**, till exempel mot kvinnors ställning och fattigdom.\n\n**Verk:** Flauberts *Madame Bovary* (1857), Henrik Ibsens *Ett dockhem* (1879), om Nora som lämnar sin man, och August Strindbergs *Röda rummet* (1879), som brukar räknas som starten för det moderna genombrottet i Sverige.' },
        { h: 'Naturalismen (sent 1800-tal)', body: '[[Naturalismen]] tog realismen ett steg längre. Man ville skildra människan nästan vetenskapligt.\n\n- Människan styrs av **arv och miljö**, inte av fri vilja.\n- Ofta skildras fattigdom, alkoholism och elände.\n\n**Viktig författare:** Émile Zola, till exempel *Germinal* (1885), om gruvarbetare.' },
        { h: 'Modernismen (1900-talet)', body: '[[Modernismen]] bröt med de gamla formerna. Världen förändrades snabbt med industri, storstäder och världskrig, och författarna sökte nya sätt att uttrycka det.\n\n- **[[Fri vers]]** utan rim och fast rytm.\n- Berättelser utan tydlig början och slut, och inre monolog där läsaren följer en persons tankar.\n- Känsla av främlingskap och osäkerhet.\n\n**Verk:** Franz Kafkas *Förvandlingen* (1915), där huvudpersonen vaknar som en insekt, och Edith Södergrans dikter, som var tidig modernism i Norden.' }
      ],
      examples: [
        { q: 'Vilken epok passar texten? ”Mitt hjärta svallar när jag står vid forsen. Naturen talar till min själ.”', a: '1. Starka känslor och storslagen natur.\n2. Det är typiskt för romantiken.\n\n**Svar:** romantiken.' },
        { q: 'Varför kan man säga att realismen var en reaktion mot romantiken?', a: '1. Romantiken skildrade känslor, fantasi och det storslagna.\n2. Realisterna tyckte att litteraturen skulle visa verkligheten och samhällets problem.\n\n**Svar:** realisterna ville bort från det drömska och i stället skildra vanliga människors liv och kritisera samhället.' },
        { q: 'Nämn två drag som är typiska för modernistisk litteratur.', a: '**Svar:** till exempel fri vers utan rim, inre monolog, berättelser utan tydlig början och slut, och en känsla av främlingskap.' }
      ],
      mistakes: [
        'Att blanda ihop **realism** (verklighet och samhällskritik) och **romantik** (känsla och natur).',
        'Att tro att naturalism handlar om naturen. Det handlar om att **arv och miljö** styr människan.',
        'Att bara räkna upp årtal. Kunna **idéerna** i varje epok är viktigare.',
        'Att glömma att epokerna överlappar varandra. Gränserna är ungefärliga.',
        'Att blanda ihop författare och epoker. Gör en egen tidslinje.'
      ],
      summary: [
        'Upplysningen: förnuft och kritik. Voltaire.',
        'Romantiken: känsla, natur och fantasi. Goethe, Shelley.',
        'Realismen: verklighet och samhällskritik. Ibsen, Strindberg, Flaubert.',
        'Naturalismen: arv och miljö styr. Zola.',
        'Modernismen: nya former, fri vers. Kafka, Södergran.',
        'Varje epok är delvis en reaktion mot den förra.'
      ],
      terms: {
        'epok': 'En tidsperiod i litteraturhistorien med typiska idéer och stildrag.',
        'upplysningen': '1700-talets epok, där förnuft och vetenskap var viktigast.',
        'romantiken': 'Epoken kring 1800-talets början, där känslor, natur och fantasi var viktigast.',
        'realismen': 'Epoken under 1800-talets andra hälft, som skildrade verkligheten och samhällsproblem.',
        'naturalismen': 'En fortsättning på realismen, där människan ses som styrd av arv och miljö.',
        'modernismen': '1900-talets epok, som bröt med gamla former, till exempel med fri vers.',
        'fri vers': 'Poesi utan fast rim och rytm.'
      }
    },
    3: {
      minutes: 10,
      why: 'I Svenska 2 ska du kunna analysera skönlitteratur, alltså förklara hur en text är uppbyggd och vad den säger. Här får du verktygen.',
      sections: [
        { h: 'Vad är en litteraturanalys?', body: 'En [[litteraturanalys]] undersöker **hur** en text är skriven och **vad** den betyder. Det är mer än att återberätta handlingen.\n\nEn bra analys:\n\n- har en tydlig **fråga** eller ett fokus, till exempel ”Hur skildras ensamhet i novellen?”\n- använder **citat** som bevis\n- **tolkar**: förklarar vad citaten visar.', fig: 's-analys' },
        { h: 'Tema och motiv', body: '- Ett [[tema]] är vad texten handlar om **på djupet**, till exempel utanförskap, makt eller att växa upp.\n- Ett [[motiv]] är en **konkret** situation eller bild som återkommer, till exempel en resa, ett fönster eller en storm.\n\nMotivet bär ofta temat. En resa (motiv) kan handla om att hitta sig själv (tema).' },
        { h: 'Berättarperspektiv', body: 'Vem berättar historien? Det kallas [[berättarperspektiv]]:\n\n- **[[Jag-berättare]]:** en person i berättelsen berättar. Vi ser bara det hen ser och tänker.\n- **[[Allvetande berättare]]:** berättaren vet allt om alla, även tankar.\n- **Begränsad tredjepersonsberättare:** ”han/hon”, men vi följer bara en persons tankar.\n\nIbland finns en [[opålitlig berättare]], som vi har skäl att inte lita på.' },
        { h: 'Miljö och personskildring', body: '- **Miljön** är var och när handlingen utspelar sig. Den kan spegla stämningen, till exempel ett mörkt, regnigt hus i en sorglig berättelse.\n- **Personerna** kan skildras på två sätt:\n  - [[Direkt personskildring]]: berättaren säger rakt ut. *”Hon var arg.”*\n  - [[Indirekt personskildring]]: vi förstår personen genom handlingar och repliker. *”Hon smällde igen dörren.”*\n\nIndirekt skildring är oftast mer levande och kallas också [[gestaltning]]: ”visa, inte berätta”.' },
        { h: 'Språk och stilfigurer', body: 'Författaren väljer ord och bilder med omsorg:\n\n- **[[Metafor]]:** bild utan ”som”. *”Livet är en resa.”*\n- **[[Liknelse]]:** jämförelse med ”som”. *”Stark som en björn.”*\n- **[[Besjälning]]:** saker får mänskliga egenskaper. *”Vinden viskade.”*\n- **[[Symbol]]:** något som står för något mer. En duva kan symbolisera fred.\n- **Ironi:** man säger motsatsen till vad man menar.\n\nFråga dig alltid: **varför** används just den bilden, och vad tillför den?' },
        { h: 'Så skriver du analysen', body: '1. **Inledning:** presentera verket (titel, författare, år) och vad du ska undersöka.\n2. **Kort om handlingen:** bara det viktigaste.\n3. **Analys** i flera stycken. Varje stycke: påstående → citat → tolkning.\n4. **Koppla till epoken** om det passar.\n5. **Avslutning:** sammanfatta din tolkning.\n\n**Mönster för ett stycke:** *”Ensamheten syns tydligt i miljöbeskrivningen. Huset beskrivs som ’tomt och tyst som en grav’. Liknelsen visar att huvudpersonen känner sig död inombords.”*' }
      ],
      examples: [
        { q: 'Vad är tema och vad är motiv? ”I novellen återkommer bilden av ett stängt fönster. Huvudpersonen känner sig instängd i sitt liv.”', a: '**Motiv:** det stängda fönstret (en konkret, återkommande bild).\n\n**Tema:** att känna sig instängd eller fången i sitt liv (vad texten handlar om på djupet).' },
        { q: 'Gör om till indirekt personskildring: ”Markus var nervös.”', a: '**Förslag:** *”Markus trummade med fingrarna mot bordet och tittade på klockan för tredje gången på en minut.”*\n\nLäsaren förstår själv att han är nervös.' },
        { q: 'Skriv ett analysstycke om citatet: ”Regnet grät mot rutan.”', a: '**Förslag:** *”Stämningen i novellen är sorgsen redan från början. Regnet beskrivs som att det ’grät mot rutan’. Besjälningen gör att naturen speglar huvudpersonens sorg, och läsaren förstår att något har gått förlorat.”*\n\nMönstret: påstående → citat → tolkning.' }
      ],
      mistakes: [
        'Att bara **återberätta** handlingen i stället för att analysera.',
        'Att använda citat utan att **tolka** vad de visar.',
        'Att blanda ihop tema (det abstrakta) och motiv (det konkreta).',
        'Att blanda ihop författaren och berättaren.',
        'Att räkna upp stilfigurer utan att förklara **varför** de används.'
      ],
      summary: [
        'En analys undersöker hur en text är skriven och vad den betyder.',
        'Tema = det abstrakta på djupet. Motiv = konkret återkommande bild.',
        'Berättarperspektiv: jag-berättare, allvetande eller begränsad.',
        'Personskildring kan vara direkt eller indirekt (gestaltning).',
        'Stilfigurer: metafor, liknelse, besjälning, symbol.',
        'Varje analysstycke: påstående → citat → tolkning.'
      ],
      terms: {
        'litteraturanalys': 'En text som undersöker hur ett skönlitterärt verk är skrivet och vad det betyder.',
        'tema': 'Vad en text handlar om på djupet, till exempel ensamhet eller makt.',
        'motiv': 'En konkret situation eller bild som återkommer i en text, till exempel en resa.',
        'berättarperspektiv': 'Från vems synvinkel berättelsen berättas.',
        'jag-berättare': 'En berättare som själv är en person i berättelsen.',
        'allvetande berättare': 'En berättare som vet allt om alla personer, även deras tankar.',
        'opålitlig berättare': 'En berättare som läsaren har skäl att inte helt lita på.',
        'direkt personskildring': 'När berättaren säger rakt ut hur en person är.',
        'indirekt personskildring': 'När läsaren förstår hur en person är genom handlingar och repliker.',
        'gestaltning': 'Att visa i stället för att berätta, så att läsaren själv förstår.',
        'metafor': 'Ett bildligt uttryck utan ”som”, till exempel ”livet är en resa”.',
        'liknelse': 'En jämförelse med ”som”, till exempel ”stark som en björn”.',
        'besjälning': 'När saker eller natur får mänskliga egenskaper, till exempel ”vinden viskade”.',
        'symbol': 'Något konkret som står för något mer, till exempel en duva för fred.'
      }
    },
    4: {
      minutes: 9,
      why: 'Svenskan har förändrats mycket på 2 000 år och förändras fortfarande. När du känner till historien förstår du varför vi stavar som vi gör och varifrån våra ord kommer.',
      sections: [
        { h: 'Språk förändras hela tiden', body: 'Alla levande språk förändras. Nya ord kommer, gamla försvinner, och uttal och grammatik ändras. Det beror bland annat på kontakt med andra folk, ny teknik och nya idéer.\n\nSvenskans historia delas in i [[perioder|språkperiod]].', fig: 's-sprakhistoria' },
        { h: 'Urnordiska och runsvenska', body: '- **[[Urnordiska]]** (ca 200–800) var ett gemensamt språk i hela Norden. Det skrevs med **runor** och finns bara kvar i korta inskrifter.\n- **[[Runsvenska]]** (ca 800–1225) talades under vikingatiden. De flesta runstenarna i Sverige är från den tiden.\n\nRunorna kallas **futharken**, efter de första tecknen.' },
        { h: 'Fornsvenska', body: '**[[Fornsvenska]]** (ca 1225–1526). Med kristendomen kom det latinska alfabetet, och man började skriva böcker. De äldsta längre texterna är **landskapslagarna**, till exempel Västgötalagen.\n\nUnder den här tiden kom **väldigt många lågtyska ord** genom [[hansan]], ett tyskt handelsförbund som dominerade handeln i Östersjön. Exempel: *betala, fönster, språk, stad* och ändelser som *-het* och *be-*.' },
        { h: 'Nysvenska', body: '**[[Nysvenska]]** räknas från **1526**, då Nya testamentet gavs ut på svenska. Hela bibeln kom 1541 (Gustav Vasas bibel). Den spreds över landet och gjorde stavningen och språket mer enhetligt.\n\n- Under 1600- och 1700-talet kom **franska** lånord, eftersom franskan var finkulturens språk: *fåtölj, paraply, trottoar*.\n- Svenska Akademien grundades 1786 och började arbeta med ordlistor.' },
        { h: 'Nusvenska', body: '**[[Nusvenska]]** är dagens svenska, från 1900-talet.\n\n- [[Stavningsreformen 1906]] gjorde stavningen mer lik uttalet: *hvad → vad* och *hafva → hava*.\n- Under 1900-talet slutade man använda verbformer i plural (*vi äro* blev *vi är*).\n- **Du-reformen** på 1960-talet gjorde att man började säga ”du” till alla.\n- I dag kommer de flesta nya lånorden från **engelska**: *mejl, jobb, chatta*.' },
        { h: 'Lånord och nyord', body: 'Ett [[lånord]] är ett ord som lånats från ett annat språk. Svenskan har lånat i vågor:\n\n| Språk | När | Exempel |\n|---|---|---|\n| Latin (och grekiska) | medeltiden | skola, kyrka, präst |\n| Lågtyska | medeltiden | betala, fönster, stad |\n| Franska | 1600–1700-tal | fåtölj, paraply, trottoar |\n| Engelska | 1900-tal till i dag | jobb, mejl, chatta |\n\nOrd som funnits i språket sedan urnordisk tid kallas [[arvord]], till exempel *mor, hus, vatten*. [[Nyord]] är nya ord, till exempel *klimatångest* och *swisha*.' }
      ],
      examples: [
        { q: 'Varför räknas 1526 som nysvenskans början?', a: '**Svar:** Då kom Nya testamentet ut på svenska. Bibelöversättningen spreds över hela landet och påverkade stavning och språk, så att svenskan blev mer enhetlig.' },
        { q: 'Från vilket språk kommer orden ”betala” och ”fönster”, och varför lånades de in?', a: '**Svar:** Från lågtyska. Under medeltiden dominerade det tyska handelsförbundet hansan handeln i Östersjön, och många tyskar bodde i svenska städer. Därför kom många ord om handel och stadsliv.' },
        { q: 'Vad ändrades i stavningsreformen 1906? Ge ett exempel.', a: '**Svar:** Stavningen blev mer lik uttalet. hv blev v, till exempel *hvad → vad*, och fv/f blev v i vissa ord, till exempel *hafva → hava* (senare *ha*).' }
      ],
      mistakes: [
        'Att blanda ihop **runsvenska** (vikingatiden, runor) och **fornsvenska** (medeltiden, latinska bokstäver).',
        'Att tro att alla gamla ord är lånord. Många är **arvord**.',
        'Att blanda ihop i vilken ordning lånvågorna kom.',
        'Att tro att språkförändring är något dåligt. Alla levande språk förändras.',
        'Att glömma de viktiga årtalen **1526** och **1906**.'
      ],
      summary: [
        'Urnordiska → runsvenska → fornsvenska → nysvenska → nusvenska.',
        '1526: Nya testamentet på svenska. Nysvenskans början.',
        '1906: stavningsreformen (hvad → vad).',
        'Lånvågor: latin, lågtyska (hansan), franska, engelska.',
        'Arvord fanns från början, lånord kom från andra språk, nyord är nya.'
      ],
      terms: {
        'språkperiod': 'En tidsperiod i ett språks historia, till exempel fornsvenska.',
        'urnordiska': 'Det gemensamma nordiska språket ca 200–800. Skrevs med runor.',
        'runsvenska': 'Svenskan under vikingatiden, ca 800–1225. Finns på runstenar.',
        'fornsvenska': 'Svenskan under medeltiden, ca 1225–1526. Skrevs med latinska bokstäver.',
        'hansan': 'Ett tyskt handelsförbund under medeltiden som gav svenskan många lågtyska ord.',
        'nysvenska': 'Svenskan från 1526 till omkring 1900.',
        'nusvenska': 'Dagens svenska, från 1900-talet och framåt.',
        'stavningsreformen 1906': 'En reform som gjorde stavningen mer lik uttalet, till exempel hvad blev vad.',
        'lånord': 'Ett ord som lånats in från ett annat språk.',
        'arvord': 'Ett ord som funnits i språket sedan urnordisk tid, till exempel mor och hus.',
        'nyord': 'Ett nytt ord i språket, till exempel swisha.'
      }
    },
    5: {
      minutes: 9,
      why: 'Alla talar olika beroende på var de kommer ifrån, vilka de är och vilken situation de är i. Här lär du dig beskriva den variationen och förstå hur svenskan hänger ihop med grannspråken.',
      sections: [
        { h: 'Språklig variation', body: 'Ingen talar exakt likadant. [[Språklig variation]] kan bero på:\n\n- **[[Dialekt]]:** var man kommer ifrån. Skånska, gotländska och norrländska låter olika.\n- **[[Sociolekt]]:** vilken social grupp man tillhör, till exempel yrke eller samhällsklass.\n- **[[Etnolekt]]:** påverkan från andra modersmål, ofta i flerspråkiga områden. Används även av dem som har svenska som modersmål.\n- **[[Kronolekt]]:** ålder. Unga och äldre använder olika ord.\n- **[[Idiolekt]]:** varje persons helt egna sätt att tala.', fig: 's-variation' },
        { h: 'Situation och mottagare', body: 'Alla byter språk beroende på situationen. Man pratar på ett sätt med kompisar och ett annat i en jobbintervju. Det kallas att [[anpassa språket|språklig anpassning]] efter **mottagare** och **situation**.\n\n- **Formellt:** neutrala ord, hela meningar. *”Jag vill gärna veta mer om tjänsten.”*\n- **Informellt:** talspråk och slang. *”Asså, berätta mer!”*\n\nAtt kunna växla mellan olika varianter är en styrka, inte ett problem.' },
        { h: 'Standardspråk och attityder', body: '[[Standardsvenska]] är den variant som används i nyheter, skola och myndigheter. Den uppfattas som neutral.\n\nMänniskor har ofta **attityder** till olika sätt att tala. Vissa dialekter uppfattas som mysiga och andra som mindre fina, och etnolekter har ibland fått oförtjänt dåligt rykte. Sådana attityder säger mer om fördomar än om språket. Alla varianter har regler och fungerar för sina talare.' },
        { h: 'De nordiska språken', body: 'Svenska, danska, norska, isländska och färöiska kommer alla från **urnordiska**. De delas in i två grupper:\n\n- **Östnordiska:** svenska och danska.\n- **Västnordiska:** norska, isländska och färöiska.\n\nSvenska, danska och norska ligger så nära varandra att man oftast kan förstå varandra. De kallas [[grannspråk]].\n\n**Finska** är inte ett nordiskt språk i den meningen. Det tillhör den **finsk-ugriska** (uraliska) språkfamiljen och är helt obesläktat med svenskan, trots att Finland är ett nordiskt land.', fig: 's-trad' },
        { h: 'Att förstå grannspråken', body: 'Danska och norska är lättare att **läsa** än att **höra**:\n\n- **Norska** liknar svenska mycket i uttal och är ofta lättast att förstå.\n- **Danska** stavas ganska likt svenska, men uttalet skiljer sig mycket.\n\nSe upp för **falska vänner**, ord som ser likadana ut men betyder olika. Exempel: *rolig* betyder ”lugn” på danska och norska, och *frokost* betyder ”lunch” på danska.\n\nTips: tala långsamt, undvik slang och fråga om du inte förstår.' },
        { h: 'Sveriges minoritetsspråk', body: 'Sverige har fem [[nationella minoritetsspråk|minoritetsspråk]] som har ett särskilt skydd i lagen:\n\n- **Finska**\n- **Meänkieli** (tornedalsfinska)\n- **Samiska** (samerna är Sveriges urfolk)\n- **Romani chib**\n- **Jiddisch**\n\nDe har talats i Sverige länge. Den som tillhör en minoritet har rätt att lära sig och använda sitt språk.' }
      ],
      examples: [
        { q: 'Vilken sorts variation? ”Hon säger ’asså’ och ’typ’ hela tiden, medan hennes mormor säger ’minsann’.”', a: '**Svar:** kronolekt. Skillnaden beror på ålder och generation.' },
        { q: 'Varför är finska inte ett nordiskt språk i språklig mening, fast Finland är ett nordiskt land?', a: '**Svar:** De nordiska språken (svenska, danska, norska, isländska, färöiska) kommer från urnordiska och är germanska språk. Finska tillhör en annan språkfamilj, den finsk-ugriska (uraliska), och är inte släkt med svenskan.' },
        { q: 'Skriv om till formell stil för ett mejl till en lärare: ”Asså jag fattar inte uppgiften, kan du typ förklara?”', a: '**Förslag:** *”Hej! Jag förstår inte riktigt uppgiften. Skulle du kunna förklara den igen?”*' }
      ],
      mistakes: [
        'Att blanda ihop **dialekt** (plats) och **sociolekt** (social grupp).',
        'Att tro att etnolekt bara talas av personer med annat modersmål.',
        'Att tro att finska är släkt med svenska.',
        'Att tro att en dialekt är ”fel svenska”. Alla varianter har egna regler.',
        'Att glömma några av de fem minoritetsspråken.'
      ],
      summary: [
        'Variation: dialekt (plats), sociolekt (grupp), etnolekt, kronolekt (ålder), idiolekt.',
        'Vi anpassar språket efter mottagare och situation.',
        'Attityder till språk säger mer om fördomar än om språket.',
        'Svenska, danska och norska är grannspråk. Finska är obesläktad.',
        'Fem minoritetsspråk: finska, meänkieli, samiska, romani chib, jiddisch.'
      ],
      terms: {
        'språklig variation': 'Att språket varierar mellan människor, platser, grupper och situationer.',
        'dialekt': 'En språkvariant som är knuten till ett geografiskt område.',
        'sociolekt': 'En språkvariant som är knuten till en social grupp, till exempel ett yrke.',
        'etnolekt': 'En språkvariant som har påverkats av andra modersmål, ofta i flerspråkiga miljöer.',
        'kronolekt': 'En språkvariant som hänger ihop med ålder eller generation.',
        'idiolekt': 'En persons helt egna sätt att använda språket.',
        'språklig anpassning': 'Att välja ord och stil efter mottagare och situation.',
        'standardsvenska': 'Den neutrala svenska som används i nyheter, skola och myndigheter.',
        'grannspråk': 'Språk som är så lika att talarna kan förstå varandra, som svenska, danska och norska.',
        'minoritetsspråk': 'Språk som talas av en minoritet. Sverige har fem nationella minoritetsspråk med särskilt skydd.'
      }
    }
  };
})();
