// Matematik 3c, kapitel 1–6.
(function () {
  const { T, graph, fig, legend } = window.LH;
  const INK = 'var(--ink)', N = 'var(--muted)', A = 'var(--accent)', R = 'var(--fysik)', K = 'var(--kemi)';

  function kvadrat() {
    const a = 120, b = 60, x0 = 40, y0 = 20;
    return `<svg viewBox="0 0 260 230" role="img" aria-label="Kvadreringsregeln som area">
      <rect x="${x0}" y="${y0}" width="${a}" height="${a}" fill="color-mix(in srgb, var(--accent) 35%, var(--surface))" stroke="${INK}"/>
      <rect x="${x0 + a}" y="${y0}" width="${b}" height="${a}" fill="color-mix(in srgb, var(--kemi) 35%, var(--surface))" stroke="${INK}"/>
      <rect x="${x0}" y="${y0 + a}" width="${a}" height="${b}" fill="color-mix(in srgb, var(--kemi) 35%, var(--surface))" stroke="${INK}"/>
      <rect x="${x0 + a}" y="${y0 + a}" width="${b}" height="${b}" fill="color-mix(in srgb, var(--fysik) 40%, var(--surface))" stroke="${INK}"/>
      ${T(x0 + a / 2, y0 + a / 2 + 6, 'a²', { size: 20, weight: 700 })}${T(x0 + a + b / 2, y0 + a / 2 + 5, 'ab', { size: 16, weight: 700 })}${T(x0 + a / 2, y0 + a + b / 2 + 5, 'ab', { size: 16, weight: 700 })}${T(x0 + a + b / 2, y0 + a + b / 2 + 5, 'b²', { size: 16, weight: 700 })}
      ${T(x0 + a / 2, y0 + a + b + 18, 'a', { size: 13, fill: N })}${T(x0 + a + b / 2, y0 + a + b + 18, 'b', { size: 13, fill: N })}${T(x0 - 12, y0 + a / 2, 'a', { size: 13, fill: N })}${T(x0 - 12, y0 + a + b / 2, 'b', { size: 13, fill: N })}</svg>`;
  }

  Object.assign(window.LEARN_FIG, {
    'm-kvadrat': () => fig(kvadrat(), 'Kvadreringsregeln som area. En kvadrat med sidan a + b består av a², b² och två rektanglar ab. Därför är (a + b)² = a² + 2ab + b².'),
    'm-parabel': () => fig(graph({ xr: [-1, 6], yr: [-2, 8], fns: [{ f: x => x * x - 6 * x + 8 }], points: [{ x: 2, y: 0, label: 'x = 2', color: R, dy: 16 }, { x: 4, y: 0, label: 'x = 4', color: R, dy: 16 }, { x: 3, y: -1, label: 'minimum', color: N, dy: 16, anchor: 'middle', dx: 0 }] }), 'Grafen till y = x² − 6x + 8. Lösningarna till x² − 6x + 8 = 0 är där grafen skär x-axeln: x = 2 och x = 4.'),
    'm-diskriminant': () => fig(graph({ xr: [-3, 3], yr: [-2, 5], fns: [{ f: x => x * x - 1, color: A }, { f: x => x * x, color: K }, { f: x => x * x + 1.5, color: R }], labels: [{ x: -2.4, y: 4.2, text: '2 lösningar', color: A, anchor: 'start', size: 10 }, { x: 1.3, y: 1.2, text: '1 lösning', color: K, anchor: 'start', size: 10 }, { x: 0, y: 2.1, text: 'inga reella', color: R, size: 10 }] }), 'En andragradsekvation kan ha två, en eller inga reella lösningar, beroende på om grafen skär, nuddar eller missar x-axeln.'),
    'm-andringskvot': () => fig(graph({ xr: [0, 4], yr: [0, 12], fns: [{ f: x => x * x + 1 }], points: [{ x: 1, y: 2, label: 'A', dx: -14 }, { x: 3, y: 10, label: 'B', dx: -14 }], segs: [{ x1: 1, y1: 2, x2: 3, y2: 10, color: R, width: 2 }, { x1: 1, y1: 2, x2: 3, y2: 2, color: N, dash: '4 3' }, { x1: 3, y1: 2, x2: 3, y2: 10, color: N, dash: '4 3' }], labels: [{ x: 2, y: 1.2, text: 'Δx = 2', color: N, size: 10 }, { x: 3.1, y: 6, text: 'Δy = 8', color: N, anchor: 'start', size: 10 }, { x: 1.6, y: 7.4, text: 'sekant', color: R, size: 10 }] }), 'Ändringskvoten mellan A och B är Δy/Δx = 8/2 = 4. Det är lutningen på sekanten genom punkterna.'),
    'm-sekant': () => fig(graph({ xr: [0, 3.2], yr: [0, 9], fns: [{ f: x => x * x, color: INK }, { f: x => 1 + 3 * (x - 1), color: R, dash: '5 4', width: 1.6 }, { f: x => 1 + 2.5 * (x - 1), color: K, dash: '5 4', width: 1.6 }, { f: x => 1 + 2 * (x - 1), color: A, width: 2.6 }], points: [{ x: 1, y: 1, label: '(1, 1)', dx: -44, dy: -4 }, { x: 2, y: 4, r: 3.5, color: R }, { x: 1.5, y: 2.25, r: 3.5, color: K }], labels: [{ x: 2.65, y: 6.3, text: 'sekant, h = 1', color: R, size: 10 }, { x: 2.9, y: 4.2, text: 'h = 0,5', color: K, size: 10, anchor: 'start' }, { x: 2.75, y: 2.3, text: 'tangent', color: A, size: 10 }] }), 'När den andra punkten flyttas närmare (h blir mindre) närmar sig sekanten tangenten. Tangentens lutning är derivatan: för y = x² i x = 1 blir den 2.'),
    'm-ex': () => fig(graph({ xr: [-2, 2.2], yr: [0, 8], fns: [{ f: x => Math.exp(x), color: A }, { f: x => Math.exp(1) * (x - 1) + Math.exp(1), color: R, dash: '5 4', width: 1.6 }], points: [{ x: 1, y: Math.E, label: 'lutning = e ≈ 2,72', color: R, dx: -10, dy: -10, anchor: 'end' }, { x: 0, y: 1, label: '(0, 1)', dx: 8, dy: 14 }] }), 'Grafen till y = eˣ. Det speciella med e är att lutningen i varje punkt är lika med funktionsvärdet. Därför är derivatan av eˣ lika med eˣ.'),
    'm-tangent': () => fig(graph({ xr: [-1, 5], yr: [-2, 10], fns: [{ f: x => x * x - 2 * x, color: INK }, { f: x => 4 * x - 9, color: R, width: 2 }], points: [{ x: 3, y: 3, label: '(3, 3)', dx: -48, dy: -4 }], labels: [{ x: 4.6, y: 8.6, text: 'y = 4x − 9', color: R, anchor: 'end', size: 11 }] }), 'Tangenten till f(x) = x² − 2x i punkten (3, 3) har lutningen f′(3) = 4.'),
    'm-extrem': () => fig(graph({ xr: [-2.5, 2.5], yr: [-3, 3], fns: [{ f: x => x * x * x - 3 * x }], points: [{ x: -1, y: 2, label: 'max (−1, 2)', color: R, dx: 0, dy: -10, anchor: 'middle' }, { x: 1, y: -2, label: 'min (1, −2)', color: K, dx: 0, dy: 18, anchor: 'middle' }], segs: [{ x1: -1.6, y1: 2, x2: -0.4, y2: 2, color: R, dash: '3 3' }, { x1: 0.4, y1: -2, x2: 1.6, y2: -2, color: K, dash: '3 3' }] }), 'Grafen till f(x) = x³ − 3x. I max- och minpunkterna är tangenten vågrät, alltså f′(x) = 0.'),
    'm-terrass': () => fig(graph({ xr: [-2, 2], yr: [-4, 4], fns: [{ f: x => x * x * x }], points: [{ x: 0, y: 0, label: 'terrasspunkt', color: R, dx: 10, dy: -8 }], segs: [{ x1: -0.8, y1: 0, x2: 0.8, y2: 0, color: R, dash: '3 3' }] }), 'f(x) = x³ har en terrasspunkt i origo. Tangenten är vågrät, men grafen fortsätter uppåt på båda sidor.'),
    'm-area': () => fig(graph({ xr: [-0.5, 3], yr: [0, 6], fns: [{ f: x => x * x }], shade: [{ f: x => x * x, a: 0, b: 2 }], labels: [{ x: 1.5, y: 0.6, text: 'area = 8/3', color: A }], points: [{ x: 2, y: 4, label: 'x = 2', dx: 8 }] }), 'Integralen av x² från 0 till 2 är arean mellan grafen och x-axeln: 8/3 ≈ 2,67 areaenheter.'),
    'm-mellan': () => fig(graph({ xr: [-0.2, 1.4], yr: [-0.2, 1.4], fns: [{ f: x => x, color: A }, { f: x => x * x, color: R }], shade: [{ f: x => x, g: x => x * x, a: 0, b: 1, color: K, opacity: .35 }], labels: [{ x: 1.2, y: 1.3, text: 'y = x', color: A, size: 10 }, { x: 1.25, y: 1.0, text: 'y = x²', color: R, size: 10 }] }), 'Arean mellan två kurvor: integrera (övre funktionen − undre funktionen). Här blir det 1/2 − 1/3 = 1/6.'),
    'm-hastighet': () => fig(graph({ xr: [0, 6], yr: [0, 12], xlabel: 't (s)', ylabel: 'v (m/s)', fns: [{ f: t => 2 * t, from: 0, to: 5 }], shade: [{ f: t => 2 * t, a: 0, b: 5 }], labels: [{ x: 3.4, y: 2.2, text: 'sträcka = 25 m', color: A }] }), 'Arean under en hastighetsgraf är sträckan. Integralen av v(t) = 2t från 0 till 5 är 25 m.'),
    'm-ratvinklig': () => fig(`<svg viewBox="0 0 280 190" role="img" aria-label="Rätvinklig triangel"><path d="M30 160 L210 160 L210 40 Z" fill="color-mix(in srgb, var(--accent) 15%, transparent)" stroke="${INK}" stroke-width="2"/><path d="M196 160 v-14 h14" fill="none" stroke="${INK}"/><path d="M68 160 A 38 38 0 0 0 62 139" fill="none" stroke="${R}" stroke-width="2"/>${T(80, 152, 'v', { size: 14, weight: 700, fill: R })}${T(120, 180, 'närliggande katet', { size: 11, fill: N })}${T(218, 96, 'motstående', { size: 11, fill: N, anchor: 'start' })}${T(218, 110, 'katet', { size: 11, fill: N, anchor: 'start' })}<text x="95" y="90" font-size="11" fill="${N}" font-family="var(--f-body)" transform="rotate(-33 95 90)">hypotenusa</text></svg>`, 'sin v = motstående/hypotenusa, cos v = närliggande/hypotenusa, tan v = motstående/närliggande.'),
    'm-enhetscirkel': () => {
      const v = 55 * Math.PI / 180, cx = 150, cy = 120, r = 90, px = cx + r * Math.cos(v), py = cy - r * Math.sin(v), qx = cx - r * Math.cos(v);
      return fig(`<svg viewBox="0 0 300 230" role="img" aria-label="Enhetscirkeln">
        <line x1="40" y1="${cy}" x2="265" y2="${cy}" stroke="${INK}"/><line x1="${cx}" y1="215" x2="${cx}" y2="15" stroke="${INK}"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${N}" stroke-width="1.6"/>
        <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="${A}" stroke-width="2.4"/><line x1="${cx}" y1="${cy}" x2="${qx}" y2="${py}" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="${px}" y1="${py}" x2="${px}" y2="${cy}" stroke="${K}" stroke-width="2" stroke-dasharray="4 3"/><line x1="${cx}" y1="${py}" x2="${px}" y2="${py}" stroke="${K}" stroke-width="1.2" stroke-dasharray="2 3"/>
        <circle cx="${px}" cy="${py}" r="5" fill="${A}"/><circle cx="${qx}" cy="${py}" r="5" fill="${R}"/>
        <path d="M${cx + 28} ${cy} A 28 28 0 0 0 ${cx + 28 * Math.cos(v)} ${cy - 28 * Math.sin(v)}" fill="none" stroke="${A}" stroke-width="2"/>${T(cx + 38, cy - 12, 'v', { size: 13, weight: 700, fill: A })}
        ${T(px + 8, py - 8, '(cos v, sin v)', { size: 11, weight: 700, fill: A, anchor: 'start' })}${T(qx - 8, py - 8, '180° − v', { size: 11, weight: 700, fill: R, anchor: 'end' })}
        ${T(px + 6, (py + cy) / 2 + 4, 'sin v', { size: 10, fill: K, anchor: 'start' })}${T(cx + 92, cy + 16, '1', { size: 11, fill: N })}${T(cx - 8, cy - 94, '1', { size: 11, fill: N, anchor: 'end' })}</svg>`, 'Enhetscirkeln har radien 1. Punkten på cirkeln har koordinaterna (cos v, sin v). Vinkeln 180° − v ger samma höjd, alltså samma sinusvärde.');
    },
    'm-triangel': () => fig(`<svg viewBox="0 0 300 190" role="img" aria-label="Triangel med beteckningar"><path d="M30 160 L270 160 L190 30 Z" fill="color-mix(in srgb, var(--accent) 12%, transparent)" stroke="${INK}" stroke-width="2"/>${T(20, 175, 'A', { size: 14, weight: 700 })}${T(280, 175, 'B', { size: 14, weight: 700 })}${T(190, 22, 'C', { size: 14, weight: 700 })}${T(150, 180, 'c', { size: 13, fill: R, weight: 700 })}${T(238, 92, 'a', { size: 13, fill: R, weight: 700 })}${T(100, 90, 'b', { size: 13, fill: R, weight: 700 })}</svg>`, 'Beteckningar: sidan a står mittemot vinkeln A, sidan b mittemot B och sidan c mittemot C.')
  });

  window.LEARN['Matte 3c'] = {
    0: {
      minutes: 11,
      why: 'Algebra är verktygslådan för resten av kursen. Kan du förenkla, faktorisera och lösa ekvationer blir derivata och integraler mycket lättare.',
      sections: [
        { h: 'Algebraiska uttryck', body: 'Ett algebraiskt uttryck innehåller [[variabler|variabel]] (bokstäver) och tal, till exempel $3x^2 + 2x - 5$.\n\n- Delarna som adderas kallas [[termer|term]]: $3x^2$, $2x$ och $-5$.\n- Det som multipliceras kallas [[faktorer|faktor]]: i $3x^2$ är 3 och $x^2$ faktorer.\n\n**Förenkla** genom att slå ihop termer av samma sort: $3x + 5x = 8x$, men $3x + 5x^2$ går inte att slå ihop.\n\n**Multiplicera in** i parenteser: $a(b + c) = ab + ac$. Två parenteser: varje term gånger varje term: $(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6$.' },
        { h: 'Kvadreringsreglerna och konjugatregeln', body: 'Några produkter kommer så ofta att de har egna regler:\n\n$$(a + b)^2 = a^2 + 2ab + b^2$$\n$$(a - b)^2 = a^2 - 2ab + b^2$$\n$$(a + b)(a - b) = a^2 - b^2$$\n\nDe två första är [[kvadreringsreglerna|kvadreringsregel]], den sista [[konjugatregeln]].\n\n**Vanligt fel:** $(x + 3)^2$ är **inte** $x^2 + 9$. Mittentermen $2 \\cdot x \\cdot 3 = 6x$ måste med: $x^2 + 6x + 9$.', fig: 'm-kvadrat' },
        { h: 'Faktorisera', body: 'Att [[faktorisera]] betyder att skriva ett uttryck som en produkt. Det är motsatsen till att multiplicera in.\n\n1. **Bryt ut** gemensamma faktorer: $6x^2 + 9x = 3x(2x + 3)$.\n2. **Konjugatregeln baklänges:** $x^2 - 25 = (x + 5)(x - 5)$.\n3. **Kvadreringsregeln baklänges:** $x^2 + 10x + 25 = (x + 5)^2$.\n\nFaktorisering behövs för att lösa ekvationer och för att förenkla bråk.' },
        { h: 'Polynom och nollproduktmetoden', body: 'Ett [[polynom]] är en summa av termer med x upphöjt till heltal, till exempel $p(x) = x^3 - 4x$. Den högsta exponenten är polynomets [[gradtal]].\n\nEtt [[nollställe]] är ett x-värde där $p(x) = 0$. Där skär grafen x-axeln.\n\n[[Nollproduktmetoden]]: om en produkt är noll måste någon av faktorerna vara noll.\n\n$$x^3 - 4x = 0 \\Rightarrow x(x + 2)(x - 2) = 0 \\Rightarrow x = 0, \\; x = -2, \\; x = 2$$\n\nTips: bryt alltid ut x först. Att dela med x tar bort lösningen x = 0!' },
        { h: 'Andragradsekvationer', body: 'En andragradsekvation på formen $x^2 + px + q = 0$ löses med [[pq-formeln]]:\n\n$$x = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}$$\n\nSiffran under rottecknet kallas [[diskriminanten|diskriminant]] och avgör antalet lösningar:\n\n- **positiv:** två lösningar\n- **noll:** en lösning\n- **negativ:** inga reella lösningar\n\nKom ihåg: x² måste ha koefficienten 1. Står det $2x^2 + \\ldots$ delar du först hela ekvationen med 2.', fig: 'm-parabel' },
        { h: 'Rationella uttryck', body: 'Ett [[rationellt uttryck]] är ett bråk med polynom, till exempel $\\frac{x^2 - 9}{x + 3}$.\n\n- Det är **inte definierat** där nämnaren är noll. Här: $x \\neq -3$.\n- **Förkorta** genom att faktorisera och stryka gemensamma faktorer: $\\frac{(x + 3)(x - 3)}{x + 3} = x - 3$.\n- **Addera** bråk genom att först göra liknämnigt.\n\n**Viktigt:** du får bara stryka **faktorer**, aldrig termer. $\\frac{x + 3}{3}$ är inte $x$.', fig: 'm-diskriminant' }
      ],
      examples: [
        { q: 'Utveckla $(2x - 3)^2$.', a: '1. Använd $(a - b)^2 = a^2 - 2ab + b^2$ med $a = 2x$ och $b = 3$.\n2. $(2x)^2 - 2 \\cdot 2x \\cdot 3 + 3^2 = 4x^2 - 12x + 9$.\n\n**Svar:** $4x^2 - 12x + 9$.' },
        { q: 'Lös $x^2 + 2x - 15 = 0$.', a: '1. $p = 2$, $q = -15$.\n2. $x = -1 \\pm \\sqrt{1 + 15} = -1 \\pm 4$.\n\n**Svar:** $x = 3$ eller $x = -5$.' },
        { q: 'Förenkla $\\frac{x^2 - 4}{x^2 + 2x}$.', a: '1. Täljaren: $x^2 - 4 = (x + 2)(x - 2)$.\n2. Nämnaren: $x^2 + 2x = x(x + 2)$.\n3. Stryk $(x + 2)$: $\\frac{x - 2}{x}$.\n\n**Svar:** $\\frac{x - 2}{x}$, där $x \\neq 0$ och $x \\neq -2$.' }
      ],
      mistakes: [
        'Att glömma mittentermen: $(a + b)^2 \\neq a^2 + b^2$.',
        'Att dela med x när man löser $x^3 = 4x$. Då försvinner lösningen x = 0.',
        'Att använda pq-formeln när x² har en annan koefficient än 1.',
        'Att stryka termer i stället för faktorer i bråk.',
        'Att glömma att ange var ett rationellt uttryck inte är definierat.'
      ],
      summary: [
        'Termer adderas, faktorer multipliceras.',
        'Kvadreringsreglerna: $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$. Konjugatregeln: $(a + b)(a - b) = a^2 - b^2$.',
        'Faktorisera genom att bryta ut eller använda reglerna baklänges.',
        'Nollproduktmetoden: om en produkt är 0 är någon faktor 0.',
        'pq-formeln löser $x^2 + px + q = 0$. Diskriminanten avgör antalet lösningar.',
        'Rationella uttryck: förkorta genom att faktorisera, och nämnaren får inte vara 0.'
      ],
      terms: {
        'variabel': 'En bokstav som står för ett tal som kan variera, till exempel x.',
        'term': 'En del i ett uttryck som adderas eller subtraheras. I 3x + 5 är 3x och 5 termer.',
        'faktor': 'Något som multipliceras. I 3x är 3 och x faktorer.',
        'kvadreringsregel': '(a + b)² = a² + 2ab + b² och (a − b)² = a² − 2ab + b².',
        'konjugatregeln': '(a + b)(a − b) = a² − b².',
        'faktorisera': 'Att skriva ett uttryck som en produkt av faktorer, till exempel x² − 9 = (x + 3)(x − 3).',
        'polynom': 'En summa av termer där x bara har positiva heltal som exponenter, till exempel x³ − 2x + 1.',
        'gradtal': 'Den högsta exponenten i ett polynom. x³ − 2x har gradtal 3.',
        'nollställe': 'Ett x-värde där funktionen är noll. Där skär grafen x-axeln.',
        'nollproduktmetoden': 'Om en produkt är noll måste minst en av faktorerna vara noll.',
        'pq-formeln': 'Formeln som löser x² + px + q = 0: x = −p/2 ± √((p/2)² − q).',
        'diskriminant': 'Talet under rottecknet i pq-formeln. Avgör om det finns två, en eller inga reella lösningar.',
        'rationellt uttryck': 'Ett bråk där täljare och nämnare är polynom.'
      }
    },
    1: {
      minutes: 10,
      why: 'Derivata handlar om hur snabbt saker förändras: fart, tillväxt eller kostnader. Det här kapitlet bygger idén från grunden, och resten av kursen bygger på den.',
      sections: [
        { h: 'Förändringshastighet', body: 'Hur snabbt ändras något? Om temperaturen stiger från 10 °C till 16 °C på 3 timmar är den **genomsnittliga** förändringen 6/3 = 2 °C per timme.\n\nFör en funktion kallas det [[ändringskvot]]:\n\n$$\\frac{\\Delta y}{\\Delta x} = \\frac{f(b) - f(a)}{b - a}$$\n\nDet är lutningen på en [[sekant]], en rät linje genom två punkter på grafen.', fig: 'm-andringskvot' },
        { h: 'Gränsvärden', body: 'Ett [[gränsvärde]] är det värde ett uttryck närmar sig när x närmar sig något.\n\nSkrivs: $\\lim_{x \\to 3} (2x + 1) = 7$, som läses ”gränsvärdet av 2x + 1 när x går mot 3”.\n\nOfta kan man bara sätta in värdet. Men ibland blir det ”0/0”, och då måste man förenkla först:\n\n$$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} \\frac{(x + 3)(x - 3)}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$$' },
        { h: 'Från sekant till tangent', body: 'Ändringskvoten ger den **genomsnittliga** förändringen. Men vad är förändringen **just i en punkt**, till exempel farten exakt nu?\n\nIdé: låt den andra punkten komma närmare och närmare. Avståndet mellan punkterna kallas h. När h går mot 0 blir sekanten en [[tangent]], en linje som bara nuddar grafen i punkten.\n\nTangentens lutning är [[derivatan|derivata]] i punkten.', fig: 'm-sekant' },
        { h: 'Derivatans definition', body: 'Derivatan av f i punkten a skrivs $f\'(a)$:\n\n$$f\'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$$\n\n**Exempel:** $f(x) = x^2$.\n\n1. $f(x + h) - f(x) = (x + h)^2 - x^2 = 2xh + h^2$\n2. Dela med h: $2x + h$\n3. Låt h gå mot 0: $f\'(x) = 2x$\n\nAlltså är lutningen för $y = x^2$ lika med $2x$. I x = 1 är lutningen 2 och i x = 3 är den 6.' },
        { h: 'Tolka derivatan', body: 'Derivatan har en **enhet**: y-enheten per x-enhet.\n\n- Om $s(t)$ är sträcka i meter och t tid i sekunder, är $s\'(t)$ farten i **m/s**.\n- Om $K(x)$ är kostnad i kronor och x antal varor, är $K\'(x)$ kronor per vara.\n\nTecknet berättar riktningen:\n\n- $f\'(a) > 0$: funktionen **växer** i punkten.\n- $f\'(a) < 0$: funktionen **avtar**.\n- $f\'(a) = 0$: tangenten är **vågrät**.\n\n**Exempel:** $T\'(5) = -2$ där T är temperatur (°C) och t tid (min) betyder: efter 5 minuter sjunker temperaturen med 2 °C per minut.' },
        { h: 'Numerisk derivering', body: 'Ibland är det svårt att räkna derivatan exakt. Då kan man [[uppskatta numeriskt|numerisk derivering]] med ett litet h, till exempel h = 0,001.\n\nBäst blir den **symmetriska** ändringskvoten:\n\n$$f\'(a) \\approx \\frac{f(a + h) - f(a - h)}{2h}$$\n\nDet är så räknare och datorer räknar derivator.' }
      ],
      examples: [
        { q: 'Beräkna ändringskvoten för $f(x) = x^2 + 1$ mellan x = 1 och x = 3.', a: '1. $f(3) = 10$ och $f(1) = 2$.\n2. $\\frac{10 - 2}{3 - 1} = \\frac{8}{2} = 4$.\n\n**Svar:** 4.' },
        { q: 'Använd derivatans definition för att bestämma $f\'(1)$ om $f(x) = 3x^2$.', a: '1. $f(1 + h) - f(1) = 3(1 + h)^2 - 3 = 3(1 + 2h + h^2) - 3 = 6h + 3h^2$.\n2. Dela med h: $6 + 3h$.\n3. Låt h gå mot 0: $6$.\n\n**Svar:** $f\'(1) = 6$.' },
        { q: 'h(t) är höjden (m) för en boll efter t sekunder. Tolka $h\'(2) = -5$.', a: '1. Enheten är m per s, alltså en hastighet.\n2. Minustecknet betyder att höjden minskar.\n\n**Svar:** Efter 2 sekunder är bollen på väg nedåt med farten 5 m/s.' }
      ],
      mistakes: [
        'Att blanda ihop ändringskvot (genomsnitt mellan två punkter) och derivata (i en punkt).',
        'Att sätta in h = 0 direkt i ändringskvoten. Då delar man med noll. Förenkla först.',
        'Att glömma termen $2xh$ när man utvecklar $(x + h)^2$.',
        'Att glömma enheten när man tolkar en derivata.',
        'Att tro att $f\'(a) = 0$ alltid betyder maximum. Det kan också vara minimum eller terrasspunkt.'
      ],
      summary: [
        'Ändringskvoten $\\Delta y/\\Delta x$ är sekantens lutning.',
        'Ett gränsvärde är det värde något närmar sig. Vid 0/0: förenkla först.',
        'Derivatan är tangentens lutning: $f\'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$.',
        'Derivatan har enheten y-enhet per x-enhet.',
        'Positiv derivata: växande. Negativ: avtagande. Noll: vågrät tangent.'
      ],
      terms: {
        'ändringskvot': 'Δy/Δx, den genomsnittliga förändringen mellan två punkter. Lutningen på sekanten.',
        'sekant': 'En rät linje som går genom två punkter på en graf.',
        'gränsvärde': 'Det värde ett uttryck närmar sig när variabeln närmar sig ett visst värde.',
        'tangent': 'En rät linje som nuddar grafen i en punkt och har samma lutning som grafen där.',
        'derivata': 'Förändringshastigheten i en punkt, alltså tangentens lutning. Skrivs f′(x).',
        'numerisk derivering': 'Att uppskatta derivatan med en ändringskvot med litet h, i stället för att räkna exakt.'
      }
    },
    2: {
      minutes: 10,
      why: 'Med deriveringsreglerna slipper du räkna med gränsvärden varje gång. Det här är det du kommer använda mest i hela kursen, och på provet.',
      sections: [
        { h: 'Potensregeln', body: 'För $f(x) = x^n$ gäller [[potensregeln]]:\n\n$$f(x) = x^n \\;\\Rightarrow\\; f\'(x) = n x^{n-1}$$\n\n”Exponenten ner som faktor, och minska exponenten med 1.”\n\n- $D(x^5) = 5x^4$\n- $D(7x^3) = 7 \\cdot 3x^2 = 21x^2$ (konstanten följer med)\n- $D(5x) = 5$ och $D(8) = 0$ (en konstant har derivatan 0)\n\nEn summa deriveras **term för term**.\n\nRegeln gäller även negativa och bråk-exponenter. Skriv om först:\n\n$$\\frac{1}{x} = x^{-1} \\Rightarrow D = -x^{-2} = -\\frac{1}{x^2} \\qquad \\sqrt{x} = x^{1/2} \\Rightarrow D = \\frac{1}{2\\sqrt{x}}$$' },
        { h: 'Talet e och exponentialfunktioner', body: '[[Talet e]] ≈ 2,718 är ett speciellt tal. Funktionen $e^x$ har egenskapen att **derivatan är lika med funktionen själv**:\n\n$$D(e^x) = e^x \\qquad D(e^{kx}) = k e^{kx}$$\n\nExponentialfunktioner beskriver tillväxt och avtagande: bakterier, ränta, radioaktivt sönderfall. Derivatan visar hur snabbt det växer.\n\n**Exempel:** $D(5e^{2x}) = 5 \\cdot 2e^{2x} = 10e^{2x}$.', fig: 'm-ex' },
        { h: 'Naturliga logaritmen', body: 'Den [[naturliga logaritmen|naturlig logaritm]] ln är ”motsatsen” till $e^x$:\n\n$$y = e^x \\iff x = \\ln y$$\n\nDet används för att lösa ekvationer: $e^x = 5 \\Rightarrow x = \\ln 5 \\approx 1{,}61$.\n\nMed ln kan man skriva om andra baser: $a^x = e^{x \\ln a}$. Därför blir:\n\n$$D(a^x) = a^x \\ln a$$\n\n**Exempel:** $D(2^x) = 2^x \\ln 2 \\approx 0{,}69 \\cdot 2^x$.\n\nObservera: potensregeln gäller **inte** här, eftersom x står i exponenten.' },
        { h: 'Tangentens ekvation', body: 'För att ta fram tangenten till $y = f(x)$ i punkten där $x = a$:\n\n1. Räkna punktens y-värde: $f(a)$.\n2. Räkna lutningen: $k = f\'(a)$.\n3. Sätt in i\n\n$$y - f(a) = f\'(a)(x - a)$$\n\nFörenkla till formen $y = kx + m$.', fig: 'm-tangent' },
        { h: 'Tillämpningar', body: 'Derivatan används för att svara på frågor om **hur snabbt** något ändras.\n\n- Om $N(t) = 200 e^{0{,}05 t}$ är antal bakterier efter t timmar, så är $N\'(t)$ ökningen i bakterier per timme.\n- Om $s(t)$ är sträcka, är $s\'(t)$ fart.\n\nSvara alltid med **enhet** och en mening om vad det betyder.' }
      ],
      examples: [
        { q: 'Derivera $f(x) = 4x^3 - \\frac{2}{x} + 5$.', a: '1. $D(4x^3) = 12x^2$.\n2. $-\\frac{2}{x} = -2x^{-1}$, och $D(-2x^{-1}) = 2x^{-2} = \\frac{2}{x^2}$.\n3. $D(5) = 0$.\n\n**Svar:** $f\'(x) = 12x^2 + \\frac{2}{x^2}$.' },
        { q: '$N(t) = 200e^{0{,}05t}$ är antal bakterier efter t timmar. Beräkna $N\'(10)$ och tolka svaret.', a: '1. $N\'(t) = 200 \\cdot 0{,}05 e^{0{,}05t} = 10e^{0{,}05t}$.\n2. $N\'(10) = 10e^{0{,}5} \\approx 16{,}5$.\n\n**Svar:** Efter 10 timmar ökar antalet med ungefär 16 bakterier per timme.' },
        { q: 'Bestäm tangentens ekvation till $f(x) = x^2 - 2x$ där $x = 3$.', a: '1. $f(3) = 9 - 6 = 3$. Punkten är (3, 3).\n2. $f\'(x) = 2x - 2$, så $f\'(3) = 4$.\n3. $y - 3 = 4(x - 3) \\Rightarrow y = 4x - 9$.\n\n**Svar:** $y = 4x - 9$.' }
      ],
      mistakes: [
        'Att glömma att en konstant blir 0 när man deriverar.',
        'Att använda potensregeln på $2^x$. Det ska vara $2^x \\ln 2$.',
        'Att glömma k vid $D(e^{kx}) = ke^{kx}$.',
        'Att derivera $\\frac{1}{x}$ till $\\frac{1}{1}$ i stället för att skriva om till $x^{-1}$ först.',
        'Att använda $f\'(a)$ som y-värde i tangentens ekvation. y-värdet är $f(a)$.'
      ],
      summary: [
        'Potensregeln: $D(x^n) = nx^{n-1}$. Konstanter blir 0.',
        'Skriv om bråk och rötter som potenser innan du deriverar.',
        '$D(e^{kx}) = ke^{kx}$.',
        '$D(a^x) = a^x \\ln a$. ln är motsatsen till e.',
        'Tangent: $y - f(a) = f\'(a)(x - a)$.'
      ],
      terms: {
        'potensregeln': 'Deriveringsregeln D(xⁿ) = n·xⁿ⁻¹.',
        'talet e': 'Ett speciellt tal, ungefär 2,718. Funktionen eˣ har derivatan eˣ.',
        'naturlig logaritm': 'ln x, logaritmen med basen e. Om y = eˣ så är x = ln y.'
      }
    },
    3: {
      minutes: 11,
      why: 'Med derivatan kan du hitta största och minsta värden, till exempel lägsta kostnad eller största volym. Optimeringsuppgifter kommer nästan alltid på provet.',
      sections: [
        { h: 'Växande och avtagande', body: 'Derivatans tecken visar hur grafen går:\n\n- $f\'(x) > 0$: funktionen är [[växande]] (grafen går uppåt).\n- $f\'(x) < 0$: funktionen är [[avtagande]] (grafen går nedåt).\n\nDär grafen byter riktning är tangenten vågrät.' },
        { h: 'Stationära punkter', body: 'En [[stationär punkt]] är där $f\'(x) = 0$. Det finns tre sorter:\n\n- [[Maximipunkt]]: grafen går upp och sedan ned. En ”topp”.\n- [[Minimipunkt]]: grafen går ned och sedan upp. En ”dal”.\n- [[Terrasspunkt]]: grafen planar ut men fortsätter åt samma håll.\n\nMax- och minpunkter kallas tillsammans [[extrempunkter|extrempunkt]].', fig: 'm-extrem' },
        { h: 'Teckenschema', body: 'Ett [[teckenschema]] visar om derivatan är positiv eller negativ. Exempel: $f(x) = x^3 - 3x$.\n\n1. Derivera: $f\'(x) = 3x^2 - 3 = 3(x + 1)(x - 1)$.\n2. Nollställen: $x = -1$ och $x = 1$.\n3. Testa ett värde i varje intervall:\n\n| x | | −1 | | 1 | |\n|---|---|---|---|---|---|\n| f′(x) | + | 0 | − | 0 | + |\n| f(x) | ↗ | max | ↘ | min | ↗ |\n\nMax i $x = -1$: $f(-1) = 2$. Min i $x = 1$: $f(1) = -2$.' },
        { h: 'Andraderivatan', body: '[[Andraderivatan]] $f\'\'(x)$ är derivatan av derivatan. Den visar hur grafen böjer sig:\n\n- $f\'\'(x) > 0$: grafen är **konvex**, som en glad mun. En stationär punkt är då ett **minimum**.\n- $f\'\'(x) < 0$: grafen är **konkav**, som en ledsen mun. En stationär punkt är ett **maximum**.\n- $f\'\'(x) = 0$: testet säger inget. Använd teckenschema.\n\nAndraderivatan är ofta snabbare än ett teckenschema.', fig: 'm-terrass' },
        { h: 'Skissa grafer', body: 'Arbetsgång för att rita en graf för hand:\n\n1. Derivera och hitta stationära punkter ($f\'(x) = 0$).\n2. Avgör typ med teckenschema eller andraderivata.\n3. Räkna ut y-värdena för punkterna.\n4. Ta reda på var grafen skär axlarna.\n5. Rita en mjuk kurva genom punkterna.\n\nFör rationella funktioner: kolla [[asymptoter|asymptot]], linjer som grafen närmar sig men aldrig når.' },
        { h: 'Optimering', body: '[[Optimering]] betyder att hitta största eller minsta värde i en verklig situation.\n\n**Arbetsgång:**\n\n1. Rita en figur och inför en variabel, till exempel x.\n2. Skriv en funktion för det som ska bli störst eller minst.\n3. Bestäm vilka x-värden som är möjliga ([[definitionsmängd]]).\n4. Derivera och lös $f\'(x) = 0$.\n5. Kontrollera att det verkligen är max eller min, och jämför med ändpunkterna.\n6. Svara på frågan med enhet.' }
      ],
      examples: [
        { q: 'Bestäm de stationära punkterna till $f(x) = x^3 - 3x^2$ och deras typ.', a: '1. $f\'(x) = 3x^2 - 6x = 3x(x - 2)$. Nollställen: $x = 0$ och $x = 2$.\n2. $f\'\'(x) = 6x - 6$.\n3. $f\'\'(0) = -6 < 0$ → max. $f(0) = 0$.\n4. $f\'\'(2) = 6 > 0$ → min. $f(2) = 8 - 12 = -4$.\n\n**Svar:** max i (0, 0) och min i (2, −4).' },
        { q: 'En rektangulär hage ska byggas mot en vägg med 40 m staket på de tre andra sidorna. Vilken är den största arean?', a: '1. Låt sidorna vinkelrätt mot väggen vara x. Då blir sidan parallell med väggen $40 - 2x$.\n2. Arean: $A(x) = x(40 - 2x) = 40x - 2x^2$, där $0 < x < 20$.\n3. $A\'(x) = 40 - 4x = 0 \\Rightarrow x = 10$.\n4. $A\'\'(x) = -4 < 0$ → maximum. $A(10) = 10 \\cdot 20 = 200$.\n\n**Svar:** 200 m², med måtten 10 m × 20 m.' },
        { q: 'Vilken typ av punkt har $f(x) = x^4$ i $x = 0$?', a: '1. $f\'(x) = 4x^3$, och $f\'(0) = 0$. Stationär punkt.\n2. $f\'\'(0) = 0$, så andraderivatatestet säger inget.\n3. Teckenschema: $f\'(x) < 0$ för $x < 0$ och $f\'(x) > 0$ för $x > 0$.\n\n**Svar:** minimipunkt.' }
      ],
      mistakes: [
        'Att tro att $f\'(x) = 0$ alltid är max eller min. Det kan vara en **terrasspunkt**.',
        'Att glömma att räkna ut **y-värdet** när frågan gäller punkten.',
        'Att tro att $f\'\'(x) = 0$ betyder terrasspunkt. Testet säger då **ingenting**.',
        'Att glömma definitionsmängden i optimeringsuppgifter.',
        'Att svara med x-värdet när frågan gäller själva största värdet.'
      ],
      summary: [
        '$f\' > 0$: växande. $f\' < 0$: avtagande.',
        'Stationär punkt: $f\'(x) = 0$. Kan vara max, min eller terrasspunkt.',
        'Teckenschema: undersök tecknet på $f\'$ på båda sidor.',
        'Andraderivatan: $f\'\' > 0$ ger min, $f\'\' < 0$ ger max.',
        'Optimering: funktion → derivera → $f\' = 0$ → kontrollera → svara med enhet.'
      ],
      terms: {
        'växande': 'En funktion är växande där y-värdena ökar när x ökar. Då är f′(x) > 0.',
        'avtagande': 'En funktion är avtagande där y-värdena minskar när x ökar. Då är f′(x) < 0.',
        'stationär punkt': 'En punkt där derivatan är noll, så att tangenten är vågrät.',
        'maximipunkt': 'En punkt där funktionen har ett lokalt största värde. Grafen går upp och sedan ned.',
        'minimipunkt': 'En punkt där funktionen har ett lokalt minsta värde. Grafen går ned och sedan upp.',
        'terrasspunkt': 'En stationär punkt där grafen planar ut men fortsätter åt samma håll.',
        'extrempunkt': 'Samlingsnamn för maximi- och minimipunkter.',
        'teckenschema': 'En tabell som visar var derivatan är positiv, negativ och noll.',
        'andraderivatan': 'Derivatan av derivatan, f″(x). Visar om grafen är konvex eller konkav.',
        'asymptot': 'En linje som grafen närmar sig mer och mer men aldrig når.',
        'optimering': 'Att hitta största eller minsta värde i en verklig situation.',
        'definitionsmängd': 'De x-värden som är tillåtna för funktionen.'
      }
    },
    4: {
      minutes: 10,
      why: 'Integraler är derivatans motsats och används för att räkna ut areor, sträckor och totala mängder. Det är kursens sista stora område.',
      sections: [
        { h: 'Primitiva funktioner', body: 'En [[primitiv funktion]] F till f är en funktion vars derivata är f: $F\'(x) = f(x)$. Man ”deriverar baklänges”.\n\nRegler:\n\n$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\qquad \\int k\\,dx = kx + C \\qquad \\int e^{kx}\\,dx = \\frac{e^{kx}}{k} + C$$\n\n”Höj exponenten med 1 och dela med den nya exponenten.”\n\nKonstanten C behövs eftersom alla konstanter försvinner när man deriverar. $x^2$, $x^2 + 5$ och $x^2 - 3$ har alla derivatan $2x$.\n\n**Kontrollera alltid genom att derivera tillbaka.**' },
        { h: 'Bestämd integral', body: 'En [[bestämd integral]] har [[integrationsgränser]] a och b:\n\n$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$\n\n**Exempel:**\n\n$$\\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{27}{3} - 0 = 9$$\n\nKonstanten C behövs inte här. Den tar ut sig själv när man drar ifrån.' },
        { h: 'Integral som area', body: 'Om $f(x) > 0$ är integralen lika med **arean mellan grafen och x-axeln** från a till b.\n\n- Ligger grafen **under** x-axeln blir integralen negativ. Vill du ha arean byter du tecken.\n- Arean **mellan två kurvor**: integrera *övre funktionen minus undre funktionen*:\n\n$$\\text{Area} = \\int_a^b \\big(f(x) - g(x)\\big)\\,dx$$\n\nSkärningspunkterna mellan kurvorna blir ofta gränserna.', fig: 'm-area' },
        { h: 'Area mellan kurvor', body: 'Arbetsgång:\n\n1. Rita grafen och avgör vilken kurva som ligger överst.\n2. Hitta skärningspunkterna genom att sätta $f(x) = g(x)$.\n3. Integrera (övre − undre) mellan skärningspunkterna.\n\n**Exempel:** mellan $y = x$ och $y = x^2$ för $0 \\le x \\le 1$ ligger $y = x$ överst:\n\n$$\\int_0^1 (x - x^2)\\,dx = \\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$$', fig: 'm-mellan' },
        { h: 'Tillämpningar', body: 'Integraler räknar ut **totala mängder** från en hastighet:\n\n- Integralen av fart $v(t)$ ger **sträckan**.\n- Integralen av ett flöde (till exempel liter per minut) ger **total mängd**.\n- Integralen av effekt ger **energi**.\n\nEnheten blir y-enheten gånger x-enheten: (m/s) · s = m.', fig: 'm-hastighet' }
      ],
      examples: [
        { q: 'Bestäm en primitiv funktion till $f(x) = 3x^2 + 4x - 1$.', a: '1. $\\int 3x^2\\,dx = x^3$.\n2. $\\int 4x\\,dx = 2x^2$.\n3. $\\int -1\\,dx = -x$.\n\n**Svar:** $F(x) = x^3 + 2x^2 - x + C$. Kontroll: $F\'(x) = 3x^2 + 4x - 1$ ✓' },
        { q: 'Beräkna $\\int_1^2 (4x^3 + 1)\\,dx$.', a: '1. $F(x) = x^4 + x$.\n2. $F(2) - F(1) = (16 + 2) - (1 + 1) = 16$.\n\n**Svar:** 16.' },
        { q: 'Beräkna arean mellan kurvan $y = 4 - x^2$ och x-axeln.', a: '1. Skärning med x-axeln: $4 - x^2 = 0 \\Rightarrow x = \\pm 2$.\n2. $\\int_{-2}^{2} (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_{-2}^{2}$.\n3. $= \\left(8 - \\frac{8}{3}\\right) - \\left(-8 + \\frac{8}{3}\\right) = 16 - \\frac{16}{3} = \\frac{32}{3}$.\n\n**Svar:** $\\frac{32}{3} \\approx 10{,}7$ areaenheter.' }
      ],
      mistakes: [
        'Att glömma **+ C** på primitiva funktioner.',
        'Att multiplicera med exponenten i stället för att dela: $\\int x^2\\,dx = \\frac{x^3}{3}$, inte $3x^3$.',
        'Att räkna $F(a) - F(b)$ i stället för $F(b) - F(a)$.',
        'Att glömma att integralen blir negativ där grafen ligger under x-axeln.',
        'Att integrera (undre − övre) när man räknar area mellan kurvor.'
      ],
      summary: [
        'Primitiv funktion: $F\' = f$. Höj exponenten och dela. Glöm inte + C.',
        'Bestämd integral: $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
        'Om $f > 0$ är integralen arean under grafen.',
        'Area mellan kurvor: integrera (övre − undre).',
        'Integralen av en hastighet ger total mängd, till exempel sträcka.'
      ],
      terms: {
        'primitiv funktion': 'En funktion F vars derivata är f. Till exempel är x² en primitiv funktion till 2x.',
        'bestämd integral': 'Integral med gränser a och b. Räknas ut som F(b) − F(a).',
        'integrationsgränser': 'Talen a och b i en bestämd integral. De anger mellan vilka x-värden man räknar.'
      }
    },
    5: {
      minutes: 11,
      why: 'Trigonometri används för att räkna ut sidor och vinklar i trianglar, inom allt från byggen och navigering till fysik. Här utvidgar du sinus och cosinus till alla vinklar och alla trianglar.',
      sections: [
        { h: 'Rätvinkliga trianglar', body: 'I en rätvinklig triangel kallas den längsta sidan [[hypotenusa]] och de andra två [[kateter|katet]]:\n\n$$\\sin v = \\frac{\\text{motstående katet}}{\\text{hypotenusa}} \\quad \\cos v = \\frac{\\text{närliggande katet}}{\\text{hypotenusa}} \\quad \\tan v = \\frac{\\text{motstående}}{\\text{närliggande}}$$\n\nDet här är repetition från Matte 1 och 2. Nu ska vi använda sinus och cosinus för **alla** vinklar och **alla** trianglar.', fig: 'm-ratvinklig' },
        { h: 'Enhetscirkeln', body: '[[Enhetscirkeln]] är en cirkel med radien 1 och mitten i origo. Om man ritar vinkeln v från positiva x-axeln hamnar man i en punkt (x, y) på cirkeln, och då är:\n\n$$\\cos v = x \\qquad \\sin v = y$$\n\nCosinus är alltså punktens x-koordinat och sinus dess y-koordinat.\n\nNu fungerar sinus och cosinus för alla vinklar, även över 90°.\n\nViktiga samband:\n\n- $\\sin(180° - v) = \\sin v$\n- $\\cos(180° - v) = -\\cos v$\n- $\\sin^2 v + \\cos^2 v = 1$ (trigonometriska ettan)\n\nDen första betyder att **två olika vinklar** mellan 0° och 180° har samma sinusvärde, till exempel 30° och 150°.', fig: 'm-enhetscirkel' },
        { h: 'Exakta värden', body: 'Några värden ska du kunna utan räknare:\n\n| v | 0° | 30° | 45° | 60° | 90° |\n|---|---|---|---|---|---|\n| sin v | 0 | $\\frac{1}{2}$ | $\\frac{1}{\\sqrt{2}}$ | $\\frac{\\sqrt{3}}{2}$ | 1 |\n| cos v | 1 | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{\\sqrt{2}}$ | $\\frac{1}{2}$ | 0 |\n| tan v | 0 | $\\frac{1}{\\sqrt{3}}$ | 1 | $\\sqrt{3}$ | – |\n\nTips: sinus för 30°, 45° och 60° är $\\frac{\\sqrt{1}}{2}$, $\\frac{\\sqrt{2}}{2}$ och $\\frac{\\sqrt{3}}{2}$. Cosinus går i omvänd ordning.' },
        { h: 'Areasatsen', body: 'I en godtycklig triangel betecknas sidorna a, b, c och vinklarna A, B, C. Sidan a står **mittemot** vinkeln A.\n\nOm du vet två sidor och vinkeln mellan dem ger [[areasatsen]] arean:\n\n$$T = \\frac{ab\\sin C}{2}$$', fig: 'm-triangel' },
        { h: 'Sinussatsen', body: '[[Sinussatsen]] gäller i alla trianglar:\n\n$$\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$$\n\nAnvänd den när du vet **en sida och vinkeln mittemot**, plus en sida eller vinkel till.\n\n**Varning, två lösningar:** när du söker en vinkel med sinussatsen kan både $v$ och $180° - v$ fungera. Kontrollera om båda ger en vinkelsumma under 180°. Då finns två olika trianglar.' },
        { h: 'Cosinussatsen', body: '[[Cosinussatsen]] är som Pythagoras sats, fast för alla trianglar:\n\n$$c^2 = a^2 + b^2 - 2ab\\cos C$$\n\nAnvänd den när du vet:\n\n- **två sidor och vinkeln mellan dem** (sök den tredje sidan), eller\n- **alla tre sidor** (sök en vinkel).\n\nOm C = 90° blir $\\cos C = 0$, och då får man Pythagoras sats.' }
      ],
      examples: [
        { q: 'Beräkna arean av en triangel med sidorna 6 cm och 10 cm och vinkeln 30° mellan dem.', a: '1. $T = \\frac{ab\\sin C}{2} = \\frac{6 \\cdot 10 \\cdot \\sin 30°}{2}$.\n2. $= \\frac{60 \\cdot 0{,}5}{2} = 15$.\n\n**Svar:** 15 cm².' },
        { q: 'I triangeln ABC är A = 40°, B = 65° och a = 8,0 cm. Beräkna b.', a: '1. Sinussatsen: $\\frac{b}{\\sin B} = \\frac{a}{\\sin A}$.\n2. $b = \\frac{8{,}0 \\cdot \\sin 65°}{\\sin 40°} = \\frac{8{,}0 \\cdot 0{,}906}{0{,}643} \\approx 11{,}3$.\n\n**Svar:** b ≈ 11,3 cm.' },
        { q: 'I triangeln ABC är b = 5,0 cm, c = 7,0 cm och A = 60°. Beräkna a.', a: '1. Cosinussatsen: $a^2 = b^2 + c^2 - 2bc\\cos A$.\n2. $a^2 = 25 + 49 - 2 \\cdot 5 \\cdot 7 \\cdot 0{,}5 = 74 - 35 = 39$.\n3. $a = \\sqrt{39} \\approx 6{,}2$.\n\n**Svar:** a ≈ 6,2 cm.' }
      ],
      mistakes: [
        'Att använda sin, cos och tan för rätvinkliga trianglar på trianglar som inte är rätvinkliga.',
        'Att glömma den andra lösningen $180° - v$ när man söker en vinkel med sinussatsen.',
        'Att blanda ihop vilken sida som står mittemot vilken vinkel.',
        'Att glömma minustecknet i cosinussatsen.',
        'Att ha räknaren inställd på radianer i stället för grader.'
      ],
      summary: [
        'I enhetscirkeln är $\\cos v = x$ och $\\sin v = y$.',
        '$\\sin(180° - v) = \\sin v$ och $\\cos(180° - v) = -\\cos v$.',
        'Areasatsen: $T = \\frac{ab\\sin C}{2}$.',
        'Sinussatsen: $\\frac{\\sin A}{a} = \\frac{\\sin B}{b}$. Se upp för två lösningar.',
        'Cosinussatsen: $c^2 = a^2 + b^2 - 2ab\\cos C$.'
      ],
      terms: {
        'hypotenusa': 'Den längsta sidan i en rätvinklig triangel, mittemot den räta vinkeln.',
        'katet': 'En av de två kortare sidorna i en rätvinklig triangel.',
        'enhetscirkeln': 'En cirkel med radien 1 och mitten i origo. Används för att definiera sin och cos för alla vinklar.',
        'areasatsen': 'Arean av en triangel: T = ab·sin C / 2, där C är vinkeln mellan sidorna a och b.',
        'sinussatsen': 'sin A/a = sin B/b = sin C/c. Gäller i alla trianglar.',
        'cosinussatsen': 'c² = a² + b² − 2ab·cos C. Gäller i alla trianglar.'
      }
    }
  };
})();
