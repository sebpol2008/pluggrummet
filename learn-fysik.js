// Fysik 2, kapitel 1–6.
(function () {
  const { T, graph, fig, legend, cards } = window.LH;
  const INK = 'var(--ink)', N = 'var(--muted)', A = 'var(--accent)', R = 'var(--fysik)', K = 'var(--kemi)';
  const mk = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`;
  const arrow = (x1, y1, x2, y2, c, id, w = 2.6) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" marker-end="url(#${id})"/>`;

  // Kastbana med hastighetens komposanter
  function kastbana() {
    const v0 = 14, al = 55 * Math.PI / 180, g = 9.82, vx = v0 * Math.cos(al), vy0 = v0 * Math.sin(al);
    const tf = 2 * vy0 / g, range = vx * tf;
    const y = x => x * Math.tan(al) - g * x * x / (2 * v0 * v0 * Math.cos(al) ** 2);
    const segs = [];
    [0.12, 0.5, 0.88].forEach(f => {
      const t = f * tf, x = vx * t, yy = vy0 * t - g * t * t / 2, vy = vy0 - g * t, k = 0.13;
      segs.push({ x1: x, y1: yy, x2: x + vx * k, y2: yy, color: A, arrow: 'b', width: 2.4 });
      if (Math.abs(vy) > 0.5) segs.push({ x1: x, y1: yy, x2: x, y2: yy + vy * k, color: R, arrow: 'r', width: 2.4 });
    });
    return graph({ w: 340, h: 220, xr: [0, range * 1.05], yr: [0, 8.5], xlabel: 'x (m)', ylabel: 'y (m)', fns: [{ f: y, from: 0, to: range, color: INK, width: 2 }], segs, points: [{ x: range / 2, y: y(range / 2), r: 3.5, label: 'högsta punkt: vᵧ = 0', dy: -10, anchor: 'middle', dx: 0 }] });
  }
  function cirkel() {
    return `<svg viewBox="0 0 300 220" role="img" aria-label="Cirkelrörelse"><defs>${mk('fca', A)}${mk('fcr', R)}</defs>
      <circle cx="150" cy="115" r="80" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="150" cy="115" r="4" fill="${N}"/><circle cx="150" cy="35" r="10" fill="${INK}"/>
      ${arrow(160, 35, 235, 35, A, 'fca')}${T(240, 30, 'v', { size: 14, weight: 700, fill: A, anchor: 'start' })}
      ${arrow(150, 47, 150, 100, R, 'fcr')}${T(160, 80, 'a och F', { size: 12, weight: 700, fill: R, anchor: 'start' })}
      <line x1="150" y1="115" x2="207" y2="172" stroke="${N}" stroke-width="1.5"/>${T(186, 148, 'r', { size: 13, fill: N })}
      ${T(150, 212, 'Hastigheten är tangent. Kraften pekar mot mitten.', { size: 11, fill: N })}</svg>`;
  }
  function gravkraft() {
    return `<svg viewBox="0 0 320 130" role="img" aria-label="Gravitationskraft"><defs>${mk('fga', R)}</defs>
      <circle cx="70" cy="60" r="34" fill="color-mix(in srgb, var(--accent) 40%, var(--surface))"/>${T(70, 65, 'm₁', { size: 15, weight: 700 })}
      <circle cx="250" cy="60" r="20" fill="color-mix(in srgb, var(--kemi) 45%, var(--surface))"/>${T(250, 65, 'm₂', { size: 13, weight: 700 })}
      ${arrow(106, 60, 150, 60, R, 'fga')}${arrow(228, 60, 184, 60, R, 'fga')}${T(128, 50, 'F', { size: 13, weight: 700, fill: R })}${T(206, 50, 'F', { size: 13, weight: 700, fill: R })}
      <line x1="70" y1="108" x2="250" y2="108" stroke="${N}" stroke-width="1.5"/><line x1="70" y1="102" x2="70" y2="114" stroke="${N}"/><line x1="250" y1="102" x2="250" y2="114" stroke="${N}"/>${T(160, 124, 'r (avstånd mellan mittpunkterna)', { size: 11, fill: N })}</svg>`;
  }
  function omlopp() {
    return `<svg viewBox="0 0 300 230" role="img" aria-label="Satellit i omloppsbana"><defs>${mk('foa', A)}${mk('for', R)}</defs>
      <circle cx="150" cy="120" r="88" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="150" cy="120" r="38" fill="color-mix(in srgb, var(--accent) 45%, var(--surface))"/>${T(150, 125, 'Jorden', { size: 12, weight: 700 })}
      <rect x="141" y="23" width="18" height="18" rx="3" fill="${INK}"/>
      ${arrow(162, 32, 235, 32, A, 'foa')}${T(240, 28, 'v', { size: 14, weight: 700, fill: A, anchor: 'start' })}
      ${arrow(150, 44, 150, 76, R, 'for')}${T(158, 64, 'F (gravitation)', { size: 11, weight: 700, fill: R, anchor: 'start' })}
      ${T(150, 224, 'Gravitationen fungerar som centripetalkraft.', { size: 11, fill: N })}</svg>`;
  }
  function kepler() {
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Keplers andra lag">
      <ellipse cx="160" cy="90" rx="130" ry="70" fill="none" stroke="var(--line)" stroke-width="2"/>
      <path d="M100 90 L290 90 A130 70 0 0 0 284 62 Z" fill="color-mix(in srgb, var(--fysik) 45%, transparent)"/>
      <path d="M100 90 L40 118 A130 70 0 0 1 32 70 Z" fill="color-mix(in srgb, var(--accent) 45%, transparent)"/>
      <circle cx="100" cy="90" r="12" fill="var(--hl)"/>${T(100, 116, 'Solen', { size: 11, weight: 700 })}
      ${T(245, 60, 'nära: snabbt', { size: 11, weight: 700, fill: R })}${T(52, 148, 'långt bort: långsamt', { size: 11, weight: 700, fill: A })}
      ${T(160, 172, 'Lika stora ytor sveps över på lika lång tid.', { size: 11, fill: N })}</svg>`;
  }
  function vag() {
    return graph({ w: 340, h: 200, xr: [0, 11.5], yr: [-3, 3.6], xlabel: 'sträcka', ylabel: 'utslag', noTicks: true, fns: [{ f: x => 2 * Math.sin(2 * Math.PI * (x - 0) / 4), color: A, from: 0, to: 10 }],
      segs: [{ x1: 1, y1: 2.7, x2: 5, y2: 2.7, color: R, width: 2 }, { x1: 1, y1: 2.4, x2: 1, y2: 3, color: R }, { x1: 5, y1: 2.4, x2: 5, y2: 3, color: R }, { x1: 7, y1: 0, x2: 7, y2: -2, color: K, arrow: 'k', width: 2 }],
      labels: [{ x: 3, y: 3.05, text: 'våglängd λ', color: R }, { x: 7, y: -2.75, text: 'amplitud', color: K }] });
  }
  function staende(n) {
    const L = 6;
    return graph({ w: 300, h: 110, xr: [0, L], yr: [-1.6, 1.6], noTicks: true, xlabel: '', ylabel: '', fns: [{ f: x => Math.sin(n * Math.PI * x / L), color: A, width: 2 }, { f: x => -Math.sin(n * Math.PI * x / L), color: A, width: 2, dash: '4 3' }],
      points: Array.from({ length: n + 1 }, (_, i) => ({ x: i * L / n, y: 0, r: 4, color: R })), labels: [{ x: L / 2, y: 1.35, text: `n = ${n}: ${n === 1 ? 'L = λ/2 (grundton)' : `L = ${n}·λ/2`}`, size: 11 }] });
  }
  function pendel() {
    return `<svg viewBox="0 0 320 190" role="img" aria-label="Pendel och fjäder"><defs>${mk('fpa', N)}</defs>
      <line x1="20" y1="20" x2="140" y2="20" stroke="${INK}" stroke-width="3"/><line x1="80" y1="20" x2="80" y2="150" stroke="var(--line)" stroke-dasharray="4 4"/>
      <line x1="80" y1="20" x2="120" y2="140" stroke="${INK}" stroke-width="2"/><circle cx="120" cy="146" r="12" fill="${A}"/>
      <path d="M48 140 A 70 70 0 0 0 112 140" fill="none" stroke="${N}" stroke-width="1.5" marker-start="url(#fpa)" marker-end="url(#fpa)"/>${T(80, 180, 'Pendel: T = 2π√(l/g)', { size: 11, weight: 700 })}${T(108, 80, 'l', { size: 13, fill: N })}
      <line x1="190" y1="20" x2="290" y2="20" stroke="${INK}" stroke-width="3"/>
      <path d="M240 20 l0 10 l-12 6 l24 10 l-24 10 l24 10 l-24 10 l24 10 l-12 6 l0 8" fill="none" stroke="${INK}" stroke-width="2"/>
      <rect x="222" y="100" width="36" height="30" rx="4" fill="${R}"/>${T(240, 120, 'm', { size: 13, weight: 700, fill: '#fff' })}
      <line x1="272" y1="92" x2="272" y2="146" stroke="${N}" stroke-width="1.5" marker-start="url(#fpa)" marker-end="url(#fpa)"/>${T(240, 180, 'Fjäder: T = 2π√(m/k)', { size: 11, weight: 700 })}</svg>`;
  }
  function plattor() {
    let o = `<defs>${mk('fpl', A)}${mk('fpr', R)}</defs><rect x="40" y="20" width="240" height="10" fill="${R}"/><rect x="40" y="160" width="240" height="10" fill="${A}"/>`;
    for (let i = 0; i < 6; i++) o += arrow(65 + i * 38, 38, 65 + i * 38, 150, 'color-mix(in srgb, var(--ink) 45%, transparent)', 'fpl', 1.6);
    o += T(30, 30, '+', { size: 20, weight: 700, fill: R }) + T(30, 172, '−', { size: 20, weight: 700, fill: A });
    o += `<circle cx="160" cy="95" r="11" fill="${R}"/>` + T(160, 100, '+', { size: 14, weight: 700, fill: '#fff' }) + arrow(172, 95, 172, 135, R, 'fpr') + T(180, 120, 'F = QE', { size: 12, weight: 700, fill: R, anchor: 'start' });
    o += T(300, 100, 'E', { size: 15, weight: 700, fill: N });
    return `<svg viewBox="0 0 320 190" role="img" aria-label="Homogent elektriskt fält">${o}</svg>`;
  }
  function magnetbana() {
    let o = `<defs>${mk('fma', A)}${mk('fmr', R)}</defs>`;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) o += `<circle cx="${30 + c * 36}" cy="${25 + r * 36}" r="2.5" fill="${N}"/>`;
    o += `<circle cx="160" cy="98" r="62" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="6 4"/>`;
    o += `<circle cx="160" cy="36" r="9" fill="${R}"/>` + T(160, 40, '+', { size: 12, weight: 700, fill: '#fff' });
    o += arrow(171, 36, 225, 36, A, 'fma') + T(230, 32, 'v', { size: 13, weight: 700, fill: A, anchor: 'start' });
    o += arrow(160, 47, 160, 82, R, 'fmr') + T(168, 72, 'F = QvB', { size: 11, weight: 700, fill: R, anchor: 'start' });
    o += T(160, 205, 'Prickarna: magnetfältet pekar ut ur skärmen.', { size: 11, fill: N });
    return `<svg viewBox="0 0 320 212" role="img" aria-label="Laddning i magnetfält">${o}</svg>`;
  }
  function transformator() {
    const coil = (x, n) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${55 + i * 90 / n}" rx="22" ry="5" fill="none" stroke="${R}" stroke-width="2.4"/>`).join('');
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Transformator">
      <rect x="80" y="30" width="160" height="120" rx="6" fill="none" stroke="${N}" stroke-width="16"/>
      ${coil(80, 5)}${coil(240, 10)}
      ${T(40, 95, 'U₁', { size: 14, weight: 700 })}${T(285, 95, 'U₂', { size: 14, weight: 700 })}
      ${T(80, 172, 'N₁ varv', { size: 11, fill: N })}${T(240, 172, 'N₂ varv', { size: 11, fill: N })}${T(160, 95, 'järnkärna', { size: 11, fill: N })}</svg>`;
  }
  function energinivaer() {
    const lv = [[1, -13.6], [2, -3.4], [3, -1.51], [4, -0.85]];
    const Y = e => 24 + 176 * Math.sqrt(-e / 13.6);
    let o = `<defs>${mk('fe1', R)}${mk('fe2', A)}${mk('fe3', 'var(--kemi)')}</defs>`;
    lv.forEach(([n, e]) => { o += `<line x1="70" y1="${Y(e)}" x2="250" y2="${Y(e)}" stroke="${INK}" stroke-width="2"/>` + T(62, Y(e) + 4, `n = ${n}`, { size: 11, anchor: 'end', fill: N }) + T(258, Y(e) + 4, String(e).replace('.', ',').replace('-', '−') + ' eV', { size: 11, anchor: 'start', fill: N }); });
    o += `<line x1="70" y1="${Y(0)}" x2="250" y2="${Y(0)}" stroke="${N}" stroke-dasharray="4 3"/>` + T(258, Y(0) + 4, '0 eV (fri)', { size: 11, anchor: 'start', fill: N });
    o += arrow(105, Y(-1.51), 105, Y(-3.4) - 3, R, 'fe1');
    o += arrow(205, Y(-0.85), 205, Y(-3.4) - 3, 'var(--kemi)', 'fe3');
    o += arrow(150, Y(-3.4), 150, Y(-13.6) - 3, A, 'fe2') + T(158, Y(-8), '122 nm (UV)', { size: 11, anchor: 'start', fill: A, weight: 700 });
    o += T(105, Y(-3.4) + 18, '656 nm (rött)', { size: 11, fill: R, weight: 700 }) + T(212, Y(-3.4) + 18, '486 nm', { size: 11, fill: 'var(--kemi)', weight: 700, anchor: 'start' });
    return `<svg viewBox="0 0 340 215" role="img" aria-label="Väteatomens energinivåer">${o}</svg>`;
  }
  function fotoeffekt() {
    const x1 = 40, y1 = 20, x2 = 150, y2 = 100, n = 60, L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    let d = '';
    for (let i = 0; i <= n; i++) { const t = i / n, off = 7 * Math.sin(t * Math.PI * 8); d += (i ? 'L' : 'M') + (x1 + (x2 - x1) * t - uy * off).toFixed(1) + ',' + (y1 + (y2 - y1) * t + ux * off).toFixed(1); }
    return `<svg viewBox="0 0 320 170" role="img" aria-label="Fotoelektrisk effekt"><defs>${mk('ffa', A)}${mk('ffr', 'var(--fysik)')}</defs>
      <rect x="40" y="110" width="240" height="30" fill="color-mix(in srgb, var(--muted) 40%, var(--surface))"/>${T(160, 160, 'metall', { size: 11, fill: N })}
      <path d="${d}" fill="none" stroke="var(--fysik)" stroke-width="2.4"/>${arrow(150, 100, 156, 105, 'var(--fysik)', 'ffr', 2.4)}${T(100, 40, 'foton (energi hf)', { size: 11, weight: 700, fill: 'var(--fysik)', anchor: 'start' })}
      <circle cx="160" cy="106" r="6" fill="${A}"/>${arrow(166, 100, 240, 40, A, 'ffa')}${T(232, 24, 'elektron med', { size: 11, weight: 700, fill: A, anchor: 'end' })}${T(232, 38, 'rörelseenergi Eₖ', { size: 11, weight: 700, fill: A, anchor: 'end' })}</svg>`;
  }
  function planck() {
    const B = (l, Tk) => 1 / (l ** 5 * (Math.exp(14388 / (l * Tk)) - 1));
    const norm = B(2898 / 7000, 7000);
    const f = Tk => l => B(l, Tk) / norm * 10;
    return graph({ w: 340, h: 220, xr: [0.1, 2.5], yr: [0, 11], xlabel: 'våglängd (µm)', ylabel: 'intensitet', ystep: 5, shade: [{ f: () => 11, a: 0.4, b: 0.7, color: 'var(--hl)', opacity: .35 }],
      fns: [{ f: f(7000), color: A }, { f: f(5800), color: 'var(--kemi)' }, { f: f(4000), color: R }],
      labels: [{ x: 0.55, y: 0.45, text: 'synligt', size: 9, color: N }, { x: 0.62, y: 9.2, text: '7000 K', color: A, anchor: 'start', size: 10 }, { x: 0.75, y: 5.4, text: '5800 K (solen)', color: 'var(--kemi)', anchor: 'start', size: 10 }, { x: 1.0, y: 1.6, text: '4000 K', color: R, anchor: 'start', size: 10 }] });
  }
  function hubble() {
    const pts = [[20, 1300], [45, 3500], [70, 4600], [95, 7000], [130, 8700], [160, 11800], [190, 13000], [230, 16600], [270, 18500], [310, 22200], [350, 24000]];
    return graph({ w: 340, h: 220, xr: [0, 380], yr: [0, 27000], xlabel: 'avstånd (Mpc)', ylabel: 'v (km/s)', xstep: 100, ystep: 10000, fns: [{ f: d => 70 * d, color: A, dash: '6 4' }], points: pts.map(([x, y]) => ({ x, y, r: 3.5, color: 'var(--fysik)' })), labels: [{ x: 250, y: 22000, text: 'v = H₀ · d', color: A, anchor: 'end' }] });
  }

  Object.assign(window.LEARN_FIG, {
    'f-kast': () => fig(kastbana() + legend([['var(--accent)', 'vₓ (konstant)'], ['var(--fysik)', 'vᵧ (ändras av g)']]), 'Ett snett kast. Den vågräta hastigheten (blå) är lika hela tiden. Den lodräta (röd) minskar på vägen upp, är noll högst upp och växer på vägen ner. Banan blir en parabel.'),
    'f-cirkel': () => fig(cirkel(), 'Likformig cirkelrörelse. Farten är konstant men riktningen ändras hela tiden. Därför finns en acceleration, och den pekar alltid mot cirkelns mitt.'),
    'f-grav': () => fig(gravkraft(), 'Två kroppar drar i varandra med lika stora men motriktade krafter, även om den ena är mycket större.'),
    'f-omlopp': () => fig(omlopp(), 'En satellit ”faller” hela tiden mot jorden men rör sig så snabbt i sidled att den hela tiden missar.'),
    'f-kepler': () => fig(kepler(), 'Keplers andra lag. Planeten rör sig snabbare nära solen och långsammare långt bort.'),
    'f-vag': () => fig(vag(), 'En våg. Våglängden λ är avståndet mellan två toppar. Amplituden är det största utslaget från jämviktsläget.'),
    'f-staende': () => fig(`<div class="fig-col">${[1, 2, 3].map(staende).join('')}</div>`, 'Stående vågor på en sträng. De röda punkterna är noder, där strängen står helt still. Mellan dem finns bukar, där den svänger mest.'),
    'f-pendel': () => fig(pendel(), 'Pendel och fjäder. Periodtiden beror inte på hur stort utslaget är, bara på längden (pendel) eller massan och fjäderkonstanten (fjäder).'),
    'f-plattor': () => fig(plattor(), 'Mellan två laddade plattor är fältet homogent: lika starkt och åt samma håll överallt. Fältet pekar från plus till minus.'),
    'f-magnet': () => fig(magnetbana(), 'En laddad partikel som rör sig vinkelrätt mot ett magnetfält påverkas av en kraft vinkelrätt mot rörelsen. Därför går den i en cirkel.'),
    'f-trafo': () => fig(transformator(), 'En transformator. Växelström i den första spolen skapar ett varierande magnetfält i järnkärnan, som inducerar en spänning i den andra spolen.'),
    'f-spektrum': () => fig(`<div class="spec"><div class="spec-bar"></div><div class="spec-ticks"><span>400 nm</span><span>500 nm</span><span>600 nm</span><span>700 nm</span></div><div class="spec-ends"><span>← UV (kortare, mer energi)</span><span>IR (längre, mindre energi) →</span></div></div>`, 'Det synliga ljuset är bara en liten del av alla elektromagnetiska vågor. Violett har kortast våglängd och mest energi per foton.'),
    'f-foto': () => fig(fotoeffekt(), 'Fotoelektrisk effekt: en foton med tillräckligt hög energi slår loss en elektron ur metallen.'),
    'f-niva': () => fig(energinivaer(), 'Väteatomens energinivåer. När elektronen hoppar ner sänds en foton ut. Hoppet från nivå 3 till 2 ger rött ljus.'),
    'f-planck': () => fig(planck(), 'Strålning från heta föremål. Ju varmare, desto mer strålning och desto kortare våglängd för toppen. Därför är heta stjärnor blåvita och svalare röda.'),
    'f-hubble': () => fig(hubble(), 'Hubbles upptäckt: ju längre bort en galax är, desto snabbare rör den sig bort från oss. Universum expanderar.'),
    'f-partiklar': () => fig(cards([{ t: 'Kvarkar', s: 'upp (u), ner (d) med flera. Bygger protoner (uud) och neutroner (udd).', c: 'var(--fysik)' }, { t: 'Leptoner', s: 'elektronen och neutrinon med flera.', c: 'var(--accent)' }, { t: 'Kraftbärare', s: 'fotonen (elektromagnetism), gluonen (stark kraft), W och Z (svag kraft).', c: 'var(--kemi)' }, { t: 'Higgspartikeln', s: 'hör ihop med att partiklar har massa.', c: 'var(--svenska)' }]), 'Standardmodellen: de minsta byggstenar vi känner till.')
  });

  window.LEARN['Fysik 2'] = {
    0: {
      minutes: 11,
      why: 'Allt som kastas, hoppar eller åker i kurvor följer de här reglerna: en fotboll, en längdhoppare, en bil i en rondell. Kapitlet bygger vidare på rörelse och krafter från Fysik 1.',
      sections: [
        { h: 'Rörelse i två dimensioner', body: 'När något rör sig snett kan man dela upp rörelsen i två riktningar: **vågrätt (x)** och **lodrätt (y)**. Hastigheten är en [[vektor]], och den kan delas upp i två [[komposanter|komposant]]:\n\n$$v_x = v\\cos\\alpha \\qquad v_y = v\\sin\\alpha$$\n\nDet viktiga är att **de två riktningarna inte påverkar varandra**. Tyngdkraften drar bara nedåt, så den påverkar bara y-rörelsen. Utan luftmotstånd är x-rörelsen helt jämn.' },
        { h: 'Vågrätt kast', body: 'Om du kastar en boll rakt ut från en klippa gäller:\n\n- **I x-led:** konstant fart, $x = v_0 t$.\n- **I y-led:** fritt fall, $y = \\frac{g t^2}{2}$ (räknat nedåt).\n\nFalltiden bestäms **bara av höjden**. En kula som skjuts vågrätt och en kula som släpps samtidigt från samma höjd landar alltså samtidigt.\n\n**Arbetsgång:** räkna först ut tiden med höjden. Använd sedan tiden för att räkna ut hur långt den kommer i x-led.' },
        { h: 'Snett kast', body: 'Vid ett [[snett kast]] med farten $v_0$ och vinkeln α börjar man med komposanterna: $v_{0x} = v_0\\cos\\alpha$ och $v_{0y} = v_0\\sin\\alpha$.\n\n$$x = v_0\\cos\\alpha \\cdot t \\qquad y = v_0\\sin\\alpha \\cdot t - \\frac{g t^2}{2}$$\n\nNyttiga saker:\n\n- I **högsta punkten** är $v_y = 0$. Då är tiden $t = \\frac{v_0\\sin\\alpha}{g}$.\n- På plan mark är flygtiden dubbelt så lång.\n- Banan är en **parabel**.\n- Utan luftmotstånd ger **45°** längst räckvidd på plan mark.', fig: 'f-kast' },
        { h: 'Likformig cirkelrörelse', body: 'Vid [[likformig cirkelrörelse]] rör sig något i en cirkel med konstant fart. Tiden för ett varv är [[perioden|period]] T:\n\n$$v = \\frac{2\\pi r}{T}$$\n\nFarten är konstant, men **riktningen ändras hela tiden**. En ändring i hastighet är en acceleration. Den pekar alltid **in mot mitten** och kallas [[centripetalacceleration]]:\n\n$$a_c = \\frac{v^2}{r}$$\n\nEnligt Newtons andra lag behövs då en kraft mot mitten, [[centripetalkraften|centripetalkraft]]:\n\n$$F_c = \\frac{m v^2}{r}$$', fig: 'f-cirkel' },
        { h: 'Vad är centripetalkraften i verkligheten?', body: 'Centripetalkraften är **ingen ny sorts kraft**. Det är summan av de vanliga krafterna, som pekar mot mitten:\n\n- **Bil i kurva:** friktionen mellan däck och väg.\n- **Sten i ett snöre:** spännkraften i snöret.\n- **Månen runt jorden:** gravitationen.\n\nOm kraften försvinner, till exempel om snöret går av, fortsätter föremålet **rakt fram** i tangentens riktning. Det flyger inte rakt ut.\n\n**Backkrön:** på toppen av ett krön blir du lättare. Om farten är $v = \\sqrt{g r}$ räcker tyngdkraften precis som centripetalkraft, och du känner dig tyngdlös.' }
      ],
      examples: [
        { q: 'En sten kastas vågrätt med 5,0 m/s från en 20 m hög klippa. Hur långt från klippan landar den?', a: '1. Tid från höjden: $20 = \\frac{9{,}82 t^2}{2}$ ger $t = \\sqrt{40/9{,}82} \\approx 2{,}02$ s.\n2. Sträcka i x-led: $x = 5{,}0 \\cdot 2{,}02 \\approx 10{,}1$ m.\n\n**Svar:** ungefär 10 m från klippan.' },
        { q: 'En boll sparkas med 15 m/s i 30° vinkel på plan mark. Hur långt når den?', a: '1. $v_{0x} = 15\\cos 30° \\approx 13{,}0$ m/s och $v_{0y} = 15\\sin 30° = 7{,}5$ m/s.\n2. Flygtid: $t = 2 \\cdot 7{,}5 / 9{,}82 \\approx 1{,}53$ s.\n3. Räckvidd: $13{,}0 \\cdot 1{,}53 \\approx 19{,}9$ m.\n\n**Svar:** ungefär 20 m.' },
        { q: 'En bil på 1 200 kg kör i 15 m/s i en kurva med radien 50 m. Hur stor kraft behövs mot kurvans mitt?', a: '1. $a_c = v^2/r = 225/50 = 4{,}5$ m/s².\n2. $F_c = m a_c = 1\\,200 \\cdot 4{,}5 = 5\\,400$ N.\n\n**Svar:** 5,4 kN. Den kraften måste friktionen mot vägen ge.' }
      ],
      mistakes: [
        'Att tro att den vågräta farten minskar i ett kast. Utan luftmotstånd är den **konstant**.',
        'Att använda hela farten $v_0$ i stället för komposanten $v_0\\sin\\alpha$ i y-led.',
        'Att tro att farten är noll högst upp. Det är bara **$v_y$** som är noll. $v_x$ finns kvar.',
        'Att tro att centripetalkraften är en egen kraft som ska ritas ut bredvid de andra.',
        'Att tro att ett föremål flyger rakt utåt när snöret går av. Det fortsätter i **tangentens** riktning.'
      ],
      summary: [
        'Dela upp rörelsen i x och y. De påverkar inte varandra.',
        'x-led: konstant fart. y-led: acceleration g nedåt.',
        'Snett kast: $v_{0x} = v_0\\cos\\alpha$, $v_{0y} = v_0\\sin\\alpha$. I högsta punkten är $v_y = 0$.',
        'Cirkelrörelse: $v = 2\\pi r/T$ och $a_c = v^2/r$ mot mitten.',
        'Centripetalkraften $F_c = mv^2/r$ är summan av verkliga krafter mot mitten.'
      ],
      terms: {
        'vektor': 'En storhet som har både storlek och riktning, till exempel hastighet och kraft. Ritas som en pil.',
        'komposant': 'En del av en vektor i en viss riktning, till exempel den vågräta delen av hastigheten.',
        'snett kast': 'Ett kast där föremålet skjuts iväg snett uppåt med en vinkel mot marken.',
        'likformig cirkelrörelse': 'Rörelse i en cirkel med konstant fart.',
        'period': 'Tiden för ett helt varv eller en hel svängning. Mäts i sekunder.',
        'centripetalacceleration': 'Accelerationen mot mitten vid cirkelrörelse: a = v²/r.',
        'centripetalkraft': 'Den totala kraften mot mitten som behövs för cirkelrörelse: F = mv²/r.'
      }
    },
    1: {
      minutes: 10,
      why: 'Gravitationen håller oss kvar på jorden, styr planeternas banor och gör att satelliter och GPS fungerar. Här lär du dig räkna på den.',
      sections: [
        { h: 'Gravitationslagen', body: 'Alla föremål med massa drar i varandra. Newton beskrev det med [[gravitationslagen]]:\n\n$$F = G\\frac{m_1 m_2}{r^2}$$\n\n- $m_1, m_2$ = massorna (kg)\n- $r$ = avståndet mellan mittpunkterna (m)\n- $G = 6{,}67 \\cdot 10^{-11}$ Nm²/kg², [[gravitationskonstanten]]\n\nKraften är **lika stor åt båda hållen**. Jorden drar i dig lika mycket som du drar i jorden, men jorden är så tung att den inte märker det.\n\nAvståndet står i kvadrat. Dubbla avståndet ger **en fjärdedel** av kraften.', fig: 'f-grav' },
        { h: 'Tyngdkraft och g', body: 'Tyngdkraften $mg$ är gravitationen från jorden. Om man sätter $mg = G\\frac{Mm}{r^2}$ får man:\n\n$$g = \\frac{GM}{r^2}$$\n\nDet är [[tyngdfaktorn|tyngdfaktor]] (eller gravitationsfältstyrkan). Vid jordytan är g ≈ 9,82 N/kg.\n\n- **Högre upp** blir g mindre, eftersom r blir större.\n- **På andra planeter** beror g på planetens massa och radie. På månen är g ungefär en sjättedel av jordens.' },
        { h: 'Satelliter och omloppsbanor', body: 'En [[satellit]] i cirkelbana hålls kvar av gravitationen, som fungerar som centripetalkraft:\n\n$$\\frac{m v^2}{r} = G\\frac{Mm}{r^2} \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{GM}{r}}$$\n\nSatellitens massa tar ut sig själv. Banfarten beror bara på jordens massa och på avståndet.\n\n- **Längre ut** går satelliten långsammare och har längre omloppstid.\n- En [[geostationär satellit]] tar exakt ett dygn för ett varv och står därför still över samma punkt. Den ligger ungefär 36 000 km över jordytan.', fig: 'f-omlopp' },
        { h: 'Keplers lagar', body: 'Johannes Kepler upptäckte tre lagar för planeternas rörelse, [[Keplers lagar]]:\n\n1. Planeterna rör sig i **ellipser** med solen i en brännpunkt.\n2. En linje mellan planet och sol sveper över **lika stora ytor på lika lång tid**. Planeten går alltså fortare nära solen.\n3. För alla planeter runt samma stjärna är $\\frac{T^2}{r^3}$ **lika stort**.\n\nMed den tredje lagen kan man räkna ut omloppstiden för en planet om man vet avståndet, eller tvärtom.', fig: 'f-kepler' },
        { h: 'Tyngdlöshet', body: 'Astronauter i rymdstationen ISS svävar. Men gravitationen där uppe är fortfarande cirka 90 % av den vid jordytan!\n\nDe svävar för att hela stationen **faller fritt** mot jorden. Den har bara så hög fart i sidled att den hela tiden missar jorden. Allt faller lika fort, så inget trycker mot golvet. Det kallas [[tyngdlöshet]].\n\nSamma sak känner du en kort stund i en berg-och-dalbana när den börjar åka nedåt.' }
      ],
      examples: [
        { q: 'Hur stor är tyngdfaktorn g 400 km över jordytan? (M = 5,97 · 10²⁴ kg, R = 6,37 · 10⁶ m)', a: '1. Avstånd från jordens mitt: $r = 6{,}37 \\cdot 10^6 + 0{,}40 \\cdot 10^6 = 6{,}77 \\cdot 10^6$ m.\n2. $g = \\frac{GM}{r^2} = \\frac{6{,}67 \\cdot 10^{-11} \\cdot 5{,}97 \\cdot 10^{24}}{(6{,}77 \\cdot 10^6)^2} \\approx 8{,}7$ N/kg.\n\n**Svar:** ungefär 8,7 N/kg.' },
        { q: 'Vilken banfart har en satellit 400 km över jordytan?', a: '1. Samma r som ovan: $6{,}77 \\cdot 10^6$ m.\n2. $v = \\sqrt{GM/r} = \\sqrt{\\frac{6{,}67 \\cdot 10^{-11} \\cdot 5{,}97 \\cdot 10^{24}}{6{,}77 \\cdot 10^6}} \\approx 7\\,700$ m/s.\n\n**Svar:** ungefär 7,7 km/s, vilket är cirka 27 000 km/h.' },
        { q: 'Hur ändras gravitationskraften mellan två kroppar om avståndet blir tre gånger så stort?', a: '1. Kraften beror på $1/r^2$.\n2. Tre gånger större avstånd ger $1/3^2 = 1/9$.\n\n**Svar:** kraften blir en niondel.' }
      ],
      mistakes: [
        'Att använda höjden över marken som r. **r räknas från jordens mitt.**',
        'Att glömma att avståndet står **i kvadrat**.',
        'Att tro att den stora kroppen drar hårdare än den lilla. Krafterna är **lika stora**.',
        'Att tro att det inte finns någon gravitation i rymden. Astronauter är tyngdlösa för att de **faller fritt**.',
        'Att tro att satellitens massa påverkar banfarten. Den tar ut sig själv.'
      ],
      summary: [
        'Gravitationslagen: $F = G m_1 m_2 / r^2$. Kraften är lika stor åt båda hållen.',
        'Tyngdfaktorn $g = GM/r^2$ minskar med höjden.',
        'Banfart i cirkelbana: $v = \\sqrt{GM/r}$. Längre ut går långsammare.',
        'Keplers lagar: ellipsbanor, lika ytor på lika tid, och $T^2/r^3$ är konstant.',
        'Tyngdlöshet beror på fritt fall, inte på att gravitationen saknas.'
      ],
      terms: {
        'gravitationslagen': 'Newtons lag om att alla massor drar i varandra med kraften F = Gm₁m₂/r².',
        'gravitationskonstanten': 'G = 6,67 · 10⁻¹¹ Nm²/kg². Ett mycket litet tal, därför märks gravitationen bara när en av massorna är enorm.',
        'tyngdfaktor': 'Gravitationens styrka på en plats, g, i N/kg (samma som m/s²). Vid jordytan är den 9,82.',
        'satellit': 'Ett föremål som går i bana runt en himlakropp, till exempel månen eller en väder-satellit.',
        'geostationär satellit': 'En satellit som går runt jorden på exakt ett dygn och därför alltid står över samma punkt.',
        'keplers lagar': 'Tre lagar som beskriver hur planeter rör sig runt solen.',
        'tyngdlöshet': 'Känslan av att vara viktlös. Uppstår när man faller fritt, inte för att gravitationen försvinner.'
      }
    },
    2: {
      minutes: 11,
      why: 'Svängningar och vågor finns i musik, jordbävningar, mobilsignaler och ljus. Här lär du dig hur de beskrivs och varför instrument låter som de gör.',
      sections: [
        { h: 'Svängningar', body: 'En [[svängning]] är en rörelse fram och tillbaka kring ett [[jämviktsläge]], som en gunga eller en vikt i en fjäder.\n\n- [[Amplituden|amplitud]] är det största utslaget från jämviktsläget.\n- [[Perioden|period]] T är tiden för en hel svängning.\n- [[Frekvensen|frekvens]] f är antalet svängningar per sekund, i hertz (Hz): $f = 1/T$.\n\nTvå viktiga exempel:\n\n$$\\text{Fjäder: } T = 2\\pi\\sqrt{\\frac{m}{k}} \\qquad \\text{Pendel: } T = 2\\pi\\sqrt{\\frac{l}{g}}$$\n\nFör små utslag beror periodtiden **inte** på amplituden. Därför kan pendlar användas i klockor.', fig: 'f-pendel' },
        { h: 'Vågor', body: 'En [[våg]] är en störning som rör sig framåt och för energi med sig, men inte materia. Vattnet i en våg åker mest upp och ner.\n\n- [[Mekaniska vågor|mekanisk våg]], som ljud och vattenvågor, behöver ett medium att röra sig i.\n- I en [[transversell våg]] svänger mediet **vinkelrätt** mot vågens riktning (vågor på ett rep).\n- I en [[longitudinell våg]] svänger mediet **längs med** vågens riktning (ljud).\n\n[[Våglängden|våglängd]] λ är avståndet mellan två vågtoppar. Vågens fart ges av vågekvationen:\n\n$$v = f\\lambda$$', fig: 'f-vag' },
        { h: 'Interferens', body: 'När två vågor möts adderas de. Det kallas [[interferens]].\n\n- **Konstruktiv interferens:** topp möter topp, och vågen blir **större**.\n- **Destruktiv interferens:** topp möter dal, och vågorna **tar ut varandra**.\n\nBrusreducerande hörlurar använder destruktiv interferens: de skickar ut en ”motvåg” som tar ut bruset.' },
        { h: 'Stående vågor', body: 'När en våg studsar fram och tillbaka på en sträng interfererar den med sig själv. Vid vissa frekvenser bildas en [[stående våg]], som ser ut att stå still.\n\n- [[Noder|nod]] är punkter som aldrig rör sig.\n- [[Bukar|buk]] är punkter där svängningen är störst.\n\nPå en sträng som sitter fast i båda ändar ryms ett helt antal halva våglängder:\n\n$$L = n\\cdot\\frac{\\lambda}{2}, \\quad n = 1, 2, 3, \\ldots$$\n\nn = 1 är **grundtonen**. Det är så gitarrer och fioler bildar toner.', fig: 'f-staende' },
        { h: 'Ljud', body: 'Ljud är en longitudinell tryckvåg. I luft går ljudet ungefär **340 m/s**.\n\n- Hög frekvens = ljus ton. Människan hör ungefär 20–20 000 Hz.\n- Hur starkt ljudet är mäts som [[ljudnivå]] i decibel (dB):\n\n$$L = 10\\lg\\frac{I}{I_0}$$\n\nVarje ökning med **10 dB** betyder **tio gånger** högre intensitet.\n\n[[Dopplereffekten]]: när en ljudkälla närmar sig hör du en högre ton, och när den åker bort en lägre. Det märks tydligt när en ambulans kör förbi.' }
      ],
      examples: [
        { q: 'En våg har frekvensen 250 Hz och våglängden 1,36 m. Vilken fart har vågen?', a: '1. $v = f\\lambda = 250 \\cdot 1{,}36 = 340$ m/s.\n\n**Svar:** 340 m/s, det är en ljudvåg i luft.' },
        { q: 'En vikt på 0,50 kg hänger i en fjäder med k = 20 N/m. Vilken periodtid får svängningen?', a: '1. $T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{0{,}50/20} = 2\\pi \\cdot 0{,}158 \\approx 0{,}99$ s.\n\n**Svar:** ungefär 1,0 s.' },
        { q: 'En gitarrsträng är 0,65 m lång. Vilken våglängd har grundtonen?', a: '1. Grundtonen är n = 1: $L = \\lambda/2$.\n2. $\\lambda = 2L = 2 \\cdot 0{,}65 = 1{,}3$ m.\n\n**Svar:** 1,3 m.' }
      ],
      mistakes: [
        'Att blanda ihop **period** (tid per svängning) och **frekvens** (svängningar per sekund).',
        'Att tro att vågen tar med sig materia. Den för bara **energi**.',
        'Att tro att en tyngre pendel svänger långsammare. Pendelns period beror bara på **längden**.',
        'Att tro att 20 dB är dubbelt så starkt som 10 dB. Det är **tio gånger** högre intensitet.',
        'Att tro att grundtonen har våglängden L. Den har **2L**.'
      ],
      summary: [
        'f = 1/T. Fjäder: $T = 2\\pi\\sqrt{m/k}$. Pendel: $T = 2\\pi\\sqrt{l/g}$.',
        'Vågor för energi. Transversella svänger vinkelrätt, longitudinella längs med.',
        'Vågekvationen: $v = f\\lambda$.',
        'Interferens: vågor förstärker eller tar ut varandra.',
        'Stående våg på sträng: $L = n\\lambda/2$, med noder och bukar.',
        'Ljudnivå i dB: +10 dB = tio gånger intensiteten. Dopplereffekten ändrar tonen.'
      ],
      terms: {
        'svängning': 'En rörelse fram och tillbaka kring ett jämviktsläge.',
        'jämviktsläge': 'Läget där föremålet är i vila om ingen drar i det, till exempel när en pendel hänger rakt ned.',
        'amplitud': 'Det största utslaget från jämviktsläget.',
        'period': 'Tiden för en hel svängning, T, i sekunder.',
        'frekvens': 'Antalet svängningar per sekund, f, i hertz (Hz). f = 1/T.',
        'våg': 'En störning som rör sig framåt och för energi med sig.',
        'mekanisk våg': 'En våg som behöver ett material att röra sig i, till exempel ljud i luft.',
        'transversell våg': 'En våg där mediet svänger vinkelrätt mot vågens riktning, som vågor på ett rep.',
        'longitudinell våg': 'En våg där mediet svänger längs med vågens riktning, som ljud.',
        'våglängd': 'Avståndet mellan två vågtoppar, λ.',
        'interferens': 'När vågor möts och adderas, så att de förstärker eller försvagar varandra.',
        'stående våg': 'En våg som ser ut att stå still, med punkter som aldrig rör sig (noder).',
        'nod': 'En punkt i en stående våg som står helt still.',
        'buk': 'En punkt i en stående våg där svängningen är som störst.',
        'ljudnivå': 'Hur starkt ett ljud är, mätt i decibel (dB).',
        'dopplereffekten': 'Att tonen ändras när ljudkällan rör sig mot eller från dig.'
      }
    },
    3: {
      minutes: 12,
      why: 'Elektriska och magnetiska fält finns i allt från mobilladdare och elmotorer till kraftverk. Här lär du dig hur laddningar och strömmar påverkas av fält och hur man skapar el genom induktion.',
      sections: [
        { h: 'Laddning och Coulombs lag', body: 'Allt består av laddade partiklar: protoner (+) och elektroner (−). [[Elektrisk laddning]] mäts i coulomb (C). En elektron har laddningen $e = 1{,}602 \\cdot 10^{-19}$ C.\n\n- Lika laddningar **stöter bort** varandra.\n- Olika laddningar **drar till** sig varandra.\n\nKraften ges av [[Coulombs lag]]:\n\n$$F = k\\frac{Q_1 Q_2}{r^2}, \\qquad k = 8{,}99 \\cdot 10^9 \\text{ Nm}^2/\\text{C}^2$$\n\nDen liknar gravitationslagen, men elektriska krafter är oerhört mycket starkare.' },
        { h: 'Elektriskt fält', body: 'Runt en laddning finns ett [[elektriskt fält]]. Det talar om vilken kraft en laddning skulle få på varje plats:\n\n$$E = \\frac{F}{Q}$$\n\nFältet ritas med fältlinjer som pekar **från plus till minus**.\n\nMellan två laddade plattor blir fältet [[homogent|homogent fält]], lika starkt överallt:\n\n$$E = \\frac{U}{d}$$\n\ndär U är spänningen och d avståndet mellan plattorna.\n\nNär en laddning flyttas genom spänningen U får den energin $W = QU$. En elektron som accelereras genom 1 volt får energin 1 [[elektronvolt]] (eV).', fig: 'f-plattor' },
        { h: 'Magnetfält', body: 'Magneter har en nordpol och en sydpol. Runt dem finns ett [[magnetfält]] som pekar från nord till syd utanför magneten.\n\nÄven **elektrisk ström skapar magnetfält**. Runt en strömförande ledare bildas cirkelformade fältlinjer. En spole med ström fungerar som en magnet, en elektromagnet.\n\nMagnetfältets styrka kallas [[magnetisk flödestäthet]], B, och mäts i tesla (T).' },
        { h: 'Krafter i magnetfält', body: 'En laddning som **rör sig** i ett magnetfält påverkas av en kraft:\n\n$$F = QvB$$\n\n(när rörelsen är vinkelrät mot fältet). Kraften är alltid **vinkelrät** mot både rörelsen och fältet. Därför ändras bara riktningen, och laddningen går i en cirkel:\n\n$$r = \\frac{mv}{QB}$$\n\nEn **strömförande ledare** i ett magnetfält påverkas på samma sätt:\n\n$$F = BIl$$\n\nDet är så en elmotor fungerar.', fig: 'f-magnet' },
        { h: 'Induktion', body: 'Om magnetfältet genom en spole **ändras**, skapas en spänning i spolen. Det kallas [[induktion]].\n\n[[Magnetiskt flöde]] är fältet gånger arean: $\\Phi = BA$. Induktionslagen säger:\n\n$$e = -N\\frac{\\Delta\\Phi}{\\Delta t}$$\n\nJu **snabbare** flödet ändras och ju **fler varv** spolen har, desto högre spänning.\n\nMinustecknet (Lenz lag) betyder att den inducerade strömmen motverkar ändringen.\n\nEn generator i ett kraftverk fungerar så: en magnet snurrar vid en spole och skapar ström.' },
        { h: 'Växelström och transformatorn', body: 'Ström från eluttaget är [[växelström]]: den byter riktning 50 gånger per sekund.\n\nMed en [[transformator]] kan man ändra spänningen:\n\n$$\\frac{U_1}{U_2} = \\frac{N_1}{N_2}$$\n\nFler varv på utgångssidan ger högre spänning.\n\nI kraftledningar används mycket hög spänning, eftersom samma effekt då kan överföras med lägre ström, och då blir förlusterna i ledningarna mindre. Nära husen sänks spänningen till 230 V.', fig: 'f-trafo' }
      ],
      examples: [
        { q: 'Två plattor 4,0 mm ifrån varandra har spänningen 200 V. Hur stor är fältstyrkan, och vilken kraft får en elektron mellan plattorna?', a: '1. $E = U/d = 200 / 0{,}0040 = 50\\,000$ V/m.\n2. $F = QE = 1{,}602 \\cdot 10^{-19} \\cdot 50\\,000 \\approx 8{,}0 \\cdot 10^{-15}$ N.\n\n**Svar:** 50 kV/m och 8,0 · 10⁻¹⁵ N.' },
        { q: 'En ledare med strömmen 2,0 A och längden 0,30 m ligger vinkelrätt mot ett magnetfält på 0,40 T. Hur stor kraft verkar på den?', a: '1. $F = BIl = 0{,}40 \\cdot 2{,}0 \\cdot 0{,}30 = 0{,}24$ N.\n\n**Svar:** 0,24 N.' },
        { q: 'En transformator ska göra om 230 V till 12 V. Primärspolen har 1 150 varv. Hur många varv behöver sekundärspolen?', a: '1. $N_2 = N_1 \\cdot U_2/U_1 = 1\\,150 \\cdot 12/230 = 60$.\n\n**Svar:** 60 varv.' }
      ],
      mistakes: [
        'Att glömma att göra om mm till m när man räknar $E = U/d$.',
        'Att tro att en laddning i vila påverkas av ett magnetfält. Den måste **röra sig**.',
        'Att tro att ett konstant magnetfält inducerar spänning. Det måste **ändras**.',
        'Att tro att fältlinjer pekar från minus till plus. De pekar **från plus till minus**.',
        'Att vända på transformatorformeln: fler varv på en sida ger **högre** spänning där.'
      ],
      summary: [
        'Coulombs lag: $F = kQ_1Q_2/r^2$. Lika laddningar stöter bort varandra.',
        'Elektriskt fält: $E = F/Q$. Mellan plattor: $E = U/d$. Energi: $W = QU$.',
        'Ström skapar magnetfält. B mäts i tesla.',
        'Kraft på rörlig laddning: $F = QvB$. På ledare: $F = BIl$.',
        'Induktion: ändrat flöde ger spänning, $e = -N\\Delta\\Phi/\\Delta t$.',
        'Transformator: $U_1/U_2 = N_1/N_2$.'
      ],
      terms: {
        'elektrisk laddning': 'En egenskap hos partiklar som gör att de påverkas av elektriska krafter. Mäts i coulomb (C).',
        'coulombs lag': 'Lagen för kraften mellan två laddningar: F = kQ₁Q₂/r².',
        'elektriskt fält': 'Området runt en laddning där andra laddningar påverkas av en kraft. E = F/Q.',
        'homogent fält': 'Ett fält som är lika starkt och har samma riktning överallt, som mellan två laddade plattor.',
        'elektronvolt': 'En energienhet: energin en elektron får när den accelereras genom 1 volt. 1 eV = 1,602 · 10⁻¹⁹ J.',
        'magnetfält': 'Området runt en magnet eller ström där magnetiska krafter verkar.',
        'magnetisk flödestäthet': 'Magnetfältets styrka, B, i tesla (T).',
        'induktion': 'När ett ändrat magnetfält skapar en spänning i en ledare eller spole.',
        'magnetiskt flöde': 'Hur mycket magnetfält som går genom en yta: Φ = BA. Mäts i weber (Wb).',
        'växelström': 'Ström som byter riktning många gånger per sekund. I Sverige 50 gånger per sekund.',
        'transformator': 'En apparat som ändrar växelspänning med hjälp av två spolar på en järnkärna.'
      }
    },
    4: {
      minutes: 11,
      why: 'Ljus är både vågor och partiklar. Det här är grunden för modern fysik och förklarar solceller, lasrar och hur vi vet vad stjärnor består av.',
      sections: [
        { h: 'Ljus som våg', body: 'Ljus är [[elektromagnetisk strålning]], en våg av elektriska och magnetiska fält som inte behöver något medium. I vakuum går ljuset med $c = 3{,}00 \\cdot 10^8$ m/s, och $c = f\\lambda$.\n\nSynligt ljus har våglängder mellan ungefär **400 nm** (violett) och **700 nm** (rött). Utanför finns UV, röntgen, IR, mikrovågor och radiovågor.\n\nAtt ljus är en våg syns när det går genom ett [[gitter]] (många smala spalter). Ljuset interfererar, och man får ljusa prickar i vissa riktningar:\n\n$$d\\sin\\theta = k\\lambda$$', fig: 'f-spektrum' },
        { h: 'Ljus som partiklar: fotoner', body: 'Ljus består också av små energipaket, [[fotoner|foton]]. Varje foton har energin:\n\n$$E = hf = \\frac{hc}{\\lambda}, \\qquad h = 6{,}626 \\cdot 10^{-34} \\text{ Js}$$\n\n[[Fotoelektrisk effekt]]: när ljus lyser på en metall kan elektroner slås loss. Men bara om varje foton har tillräckligt hög energi. Starkare rött ljus hjälper inte, men svagt UV-ljus fungerar.\n\nEinstein förklarade det:\n\n$$hf = W + E_k$$\n\nFotonens energi går till att slita loss elektronen ([[utträdesarbetet|utträdesarbete]] W), och resten blir elektronens rörelseenergi.', fig: 'f-foto' },
        { h: 'Vågpartikeldualitet', body: 'Ljus beter sig alltså ibland som våg och ibland som partiklar. Det kallas [[vågpartikeldualitet]].\n\nDet gäller även tvärtom: partiklar som elektroner beter sig som vågor. De har en [[de Broglie-våglängd]]:\n\n$$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$$\n\nElektroner som skickas genom ett gitter ger interferensmönster precis som ljus. Det används i elektronmikroskop.' },
        { h: 'Atomens energinivåer', body: 'Elektronerna i en atom kan bara ha vissa bestämda energier, [[energinivåer|energinivå]]. Den lägsta är [[grundtillståndet|grundtillstånd]].\n\n- När en elektron hoppar **upp** måste den ta upp en foton med exakt rätt energi. Atomen blir [[exciterad]].\n- När den faller **ner** sänds en foton ut med energin = skillnaden mellan nivåerna.\n\nFör väteatomen gäller:\n\n$$E_n = -\\frac{13{,}6}{n^2} \\text{ eV}$$', fig: 'f-niva' },
        { h: 'Spektra', body: 'Eftersom varje grundämne har sina egna energinivåer sänder det ut **sina egna våglängder**. Det blir som ett fingeravtryck.\n\n- Ett [[emissionsspektrum]] har ljusa linjer på svart bakgrund. Det kommer från en het gas som sänder ut ljus.\n- Ett [[absorptionsspektrum]] har mörka linjer i ett regnbågsspektrum. Det uppstår när ljus går genom en kallare gas som tar upp vissa våglängder.\n\nGenom att studera linjerna i stjärnljus vet vi vad stjärnorna består av, utan att någonsin ha varit där.' }
      ],
      examples: [
        { q: 'Vilken energi har en foton med våglängden 600 nm? Svara i J och eV.', a: '1. $E = \\frac{hc}{\\lambda} = \\frac{6{,}626 \\cdot 10^{-34} \\cdot 3{,}00 \\cdot 10^8}{600 \\cdot 10^{-9}} \\approx 3{,}3 \\cdot 10^{-19}$ J.\n2. I eV: $3{,}3 \\cdot 10^{-19} / 1{,}602 \\cdot 10^{-19} \\approx 2{,}1$ eV.\n\n**Svar:** 3,3 · 10⁻¹⁹ J, alltså ungefär 2,1 eV.' },
        { q: 'Utträdesarbetet för natrium är 2,3 eV. Ljus med fotonenergin 3,0 eV lyser på metallen. Vilken största rörelseenergi får elektronerna?', a: '1. $E_k = hf - W = 3{,}0 - 2{,}3 = 0{,}7$ eV.\n\n**Svar:** 0,7 eV.' },
        { q: 'En elektron i väte faller från n = 3 till n = 2. Vilken våglängd får fotonen?', a: '1. $E_3 = -13{,}6/9 = -1{,}51$ eV och $E_2 = -13{,}6/4 = -3{,}40$ eV.\n2. Fotonens energi: $1{,}89$ eV $= 1{,}89 \\cdot 1{,}602 \\cdot 10^{-19} \\approx 3{,}03 \\cdot 10^{-19}$ J.\n3. $\\lambda = hc/E = \\frac{6{,}626 \\cdot 10^{-34} \\cdot 3{,}00 \\cdot 10^8}{3{,}03 \\cdot 10^{-19}} \\approx 656$ nm.\n\n**Svar:** 656 nm, rött ljus.' }
      ],
      mistakes: [
        'Att tro att starkare ljus ger elektroner med mer energi. Det är **frekvensen** som avgör energin per foton.',
        'Att glömma att göra om nm till m ($10^{-9}$).',
        'Att blanda ihop J och eV. 1 eV = 1,602 · 10⁻¹⁹ J.',
        'Att tro att elektronerna kan ha vilken energi som helst i atomen. Bara **vissa nivåer** är tillåtna.',
        'Att tro att ljus antingen är våg eller partikel. Det har **båda** egenskaperna.'
      ],
      summary: [
        'Ljus är elektromagnetiska vågor, $c = f\\lambda$. Synligt ljus: 400–700 nm.',
        'Gitter: $d\\sin\\theta = k\\lambda$.',
        'Fotonens energi: $E = hf = hc/\\lambda$.',
        'Fotoelektrisk effekt: $hf = W + E_k$.',
        'Partiklar har våglängd: $\\lambda = h/p$.',
        'Atomer har energinivåer. Hopp ger fotoner med bestämda våglängder, som syns i spektra.'
      ],
      terms: {
        'elektromagnetisk strålning': 'Vågor av elektriska och magnetiska fält, till exempel ljus, radio och röntgen. Går med ljusets fart.',
        'gitter': 'En skiva med väldigt många smala, tätt liggande spalter som delar upp ljus i olika riktningar.',
        'foton': 'Ett energipaket av ljus. Energin är E = hf.',
        'fotoelektrisk effekt': 'När ljus slår loss elektroner från en metall. Visar att ljus består av fotoner.',
        'utträdesarbete': 'Den minsta energi som behövs för att slita loss en elektron från en metall.',
        'vågpartikeldualitet': 'Att ljus och partiklar har både våg- och partikelegenskaper.',
        'de broglie-våglängd': 'Den våglängd som en partikel har: λ = h/p.',
        'energinivå': 'En av de bestämda energier som en elektron kan ha i en atom.',
        'grundtillstånd': 'Den lägsta energinivån i en atom.',
        'exciterad': 'När en atom har en elektron på en högre energinivå än grundtillståndet.',
        'emissionsspektrum': 'Ljusa linjer från en het gas som sänder ut ljus. Varje grundämne har sina egna linjer.',
        'absorptionsspektrum': 'Mörka linjer i ett spektrum där en gas har tagit upp vissa våglängder.'
      }
    },
    5: {
      minutes: 10,
      why: 'Här kopplar du ihop allt du lärt dig om ljus och partiklar för att förstå stjärnor, universums ålder och vad allt består av.',
      sections: [
        { h: 'Stjärnornas ljus', body: 'Alla varma föremål sänder ut strålning, så kallad [[svartkroppsstrålning]]. Ju varmare föremålet är:\n\n- desto **mer** strålning sänds ut, och\n- desto **kortare** våglängd har toppen i spektrumet.\n\n[[Wiens förskjutningslag]] ger sambandet:\n\n$$\\lambda_{max} \\cdot T = 2{,}9 \\cdot 10^{-3} \\text{ m·K}$$\n\nSå kan man mäta en stjärnas yttemperatur från dess färg. Röda stjärnor är svalare (cirka 3 000 K), solen är gul (cirka 5 800 K) och blåvita stjärnor är hetare än 10 000 K.\n\nStjärnans totala utstrålade effekt ges av Stefan–Boltzmanns lag: $P = \\sigma A T^4$.', fig: 'f-planck' },
        { h: 'Stjärnornas liv', body: 'Stjärnor föds i stora moln av gas och stoft som drar ihop sig av gravitationen. När det blir tillräckligt hett i mitten startar [[fusion]]: vätekärnor slås ihop till helium, och energi frigörs. Det är det som får stjärnor att lysa.\n\nHur stjärnan slutar beror på massan:\n\n- **Som solen:** blir en röd jätte och sedan en vit dvärg.\n- **Mycket tunga stjärnor:** exploderar som supernova och lämnar kvar en neutronstjärna eller ett svart hål.\n\nAlla tyngre grundämnen, som syret du andas och järnet i ditt blod, har bildats i stjärnor.' },
        { h: 'Universum expanderar', body: 'Ljus från avlägsna galaxer är förskjutet mot längre våglängder, [[rödförskjutning]]. Det betyder att galaxerna rör sig **bort** från oss.\n\nEdwin Hubble upptäckte att ju längre bort en galax är, desto snabbare rör den sig bort. Det kallas [[Hubbles lag]]:\n\n$$v = H_0 \\cdot d$$\n\nH₀ ≈ 70 (km/s)/Mpc. En megaparsec (Mpc) är ungefär 3,3 miljoner ljusår.\n\nUniversum expanderar. Om man räknar baklänges får man fram att allt en gång var samlat. Ett ungefärligt värde på universums ålder är $1/H_0$, cirka 14 miljarder år.', fig: 'f-hubble' },
        { h: 'Big bang och bakgrundsstrålningen', body: 'Enligt teorin om [[big bang]] började universum för ungefär 13,8 miljarder år sedan i ett extremt hett och tätt tillstånd, och har sedan dess expanderat och svalnat.\n\nTre viktiga bevis:\n\n1. **Universum expanderar** (Hubbles lag).\n2. **[[Kosmisk bakgrundsstrålning]]:** en svag strålning som kommer från alla håll. Den sändes ut när universum var cirka 380 000 år gammalt och har sedan sträckts ut till mikrovågor. Temperaturen är cirka 2,7 K.\n3. **Mängden lätta grundämnen**, till exempel väte och helium, stämmer med vad teorin förutsäger.' },
        { h: 'Standardmodellen', body: '[[Standardmodellen]] beskriver de minsta byggstenar vi känner till:\n\n- [[Kvarkar|kvark]]: protonen består av två uppkvarkar och en nerkvark (uud), neutronen av udd.\n- [[Leptoner|lepton]]: till exempel elektronen och den nästan masslösa neutrinon.\n- [[Kraftbärare]]: partiklar som förmedlar krafter, till exempel fotonen (elektromagnetisk kraft) och gluonen (stark kraft).\n- **Higgspartikeln**, som hänger ihop med att partiklar har massa.\n\nDet finns fyra grundläggande krafter: gravitation, elektromagnetisk kraft, stark kraft och svag kraft. Gravitationen ingår inte i standardmodellen.', fig: 'f-partiklar' }
      ],
      examples: [
        { q: 'Solens spektrum har sin topp vid ungefär 500 nm. Vilken yttemperatur har solen?', a: '1. $T = \\frac{2{,}9 \\cdot 10^{-3}}{500 \\cdot 10^{-9}} = 5\\,800$ K.\n\n**Svar:** ungefär 5 800 K.' },
        { q: 'En galax rör sig bort med 14 000 km/s. Hur långt bort är den om H₀ = 70 (km/s)/Mpc?', a: '1. $d = v/H_0 = 14\\,000 / 70 = 200$ Mpc.\n\n**Svar:** 200 Mpc, ungefär 650 miljoner ljusår.' },
        { q: 'Uppskatta universums ålder med $1/H_0$ om H₀ = 70 (km/s)/Mpc. (1 Mpc = 3,086 · 10¹⁹ km)', a: '1. $1/H_0 = \\frac{3{,}086 \\cdot 10^{19} \\text{ km}}{70 \\text{ km/s}} \\approx 4{,}4 \\cdot 10^{17}$ s.\n2. Ett år är cirka $3{,}16 \\cdot 10^7$ s: $4{,}4 \\cdot 10^{17} / 3{,}16 \\cdot 10^7 \\approx 1{,}4 \\cdot 10^{10}$ år.\n\n**Svar:** ungefär 14 miljarder år.' }
      ],
      mistakes: [
        'Att tro att röda stjärnor är hetast. **Blåvita** är hetast.',
        'Att tro att galaxerna rör sig bort från **oss** för att vi är i mitten. Alla galaxer avlägsnar sig från varandra.',
        'Att tro att big bang var en explosion **i** rummet. Det är rummet självt som expanderar.',
        'Att glömma att göra om nm till m i Wiens lag.',
        'Att tro att protoner och neutroner är minsta byggstenarna. De består av **kvarkar**.'
      ],
      summary: [
        'Wiens lag: $\\lambda_{max} T = 2{,}9 \\cdot 10^{-3}$ m·K. Färgen visar temperaturen.',
        'Stjärnor lyser genom fusion av väte till helium.',
        'Hubbles lag: $v = H_0 d$. Universum expanderar.',
        'Big bang för cirka 13,8 miljarder år sedan. Bevis: expansionen, bakgrundsstrålningen och de lätta grundämnena.',
        'Standardmodellen: kvarkar, leptoner, kraftbärare och higgspartikeln.'
      ],
      terms: {
        'svartkroppsstrålning': 'Strålningen som alla varma föremål sänder ut. Färgen beror på temperaturen.',
        'wiens förskjutningslag': 'λmax · T = 2,9 · 10⁻³ m·K. Visar att varmare föremål strålar med kortare våglängd.',
        'fusion': 'När lätta atomkärnor slås ihop till tyngre och energi frigörs. Det är så stjärnor lyser.',
        'rödförskjutning': 'När ljus får längre våglängd för att källan rör sig bort från oss.',
        'hubbles lag': 'v = H₀ · d. Galaxer avlägsnar sig snabbare ju längre bort de är.',
        'big bang': 'Teorin om att universum började i ett extremt hett och tätt tillstånd för cirka 13,8 miljarder år sedan.',
        'kosmisk bakgrundsstrålning': 'Svag mikrovågsstrålning från alla håll i rymden, kvar från universums tidiga skede.',
        'standardmodellen': 'Teorin som beskriver de minsta byggstenarna och tre av de fyra grundkrafterna.',
        'kvark': 'En elementarpartikel som bygger upp protoner och neutroner.',
        'lepton': 'En grupp elementarpartiklar som bland annat innehåller elektronen och neutrinon.',
        'kraftbärare': 'Partiklar som förmedlar krafter, till exempel fotonen och gluonen.'
      }
    }
  };
})();
