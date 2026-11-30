// Pluggrummets läsdel: lärobokstexter per kapitel, begreppslista och figurer.
// Text i "body" är markdown. [[ord]] eller [[visad text|begrepp]] blir ett tryckbart begrepp.
// "fig" pekar på en figur i LEARN_FIG nedan. Figurerna ritas som SVG och följer appens färger.
(function () {
  const E = 'var(--accent)', P = 'var(--fysik)', N = 'var(--muted)', INK = 'var(--ink)', LINE = 'var(--line)', SURF = 'var(--surface-2)';
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" fill="${o.fill || INK}" font-family="var(--f-body)" text-anchor="${o.anchor || 'middle'}" font-weight="${o.weight || 400}">${s}</text>`;

  // Atom med kärna (protoner/neutroner) och elektronskal
  function atom({ p, n, shells, label, simple, w = 300, h = 230, cy: cyIn }) {
    const cx = w / 2, cy = cyIn || 108;
    const radii = [44, 70, 96, 118];
    let o = '';
    shells.forEach((cnt, i) => {
      const r = radii[i];
      o += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${LINE}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
      for (let k = 0; k < cnt; k++) {
        const a = (k / cnt) * 2 * Math.PI - Math.PI / 2 + i * 0.35;
        const x = (cx + r * Math.cos(a)).toFixed(1), y = (cy + r * Math.sin(a)).toFixed(1);
        o += `<circle cx="${x}" cy="${y}" r="6" fill="${E}"/>` + T(x, +y + 3.5, '−', { size: 10, fill: 'var(--accent-ink)', weight: 700 });
      }
    });
    if (simple) {
      o += `<circle cx="${cx}" cy="${cy}" r="20" fill="${P}" opacity=".9"/>` + T(cx, cy + 5, simple, { size: 13, weight: 700, fill: '#fff' });
    } else {
      const total = p + n; let pp = 0, nn = 0;
      for (let i = 0; i < total; i++) {
        const isP = (i % 2 === 0 && pp < p) || nn >= n; if (isP) pp++; else nn++;
        const rr = 5.4 * Math.sqrt(i + 0.5), th = i * 2.39996;
        o += `<circle cx="${(cx + rr * Math.cos(th)).toFixed(1)}" cy="${(cy + rr * Math.sin(th)).toFixed(1)}" r="5.6" fill="${isP ? P : N}" stroke="var(--surface)" stroke-width="1"/>`;
      }
    }
    if (label) o += T(cx, 16, label, { size: 14, weight: 700 });
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || 'Atom'}">${o}</svg>`;
  }
  const legend = (items) => `<div class="fig-legend">${items.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;
  const fig = (inner, caption) => `<figure class="lfig">${inner}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;

  // Förenklad karta över periodiska systemet (period 1–6, utan f-blocket)
  function ptSchema(mode, look) {
    const rows = [[1, 18], [1, 2, 13, 14, 15, 16, 17, 18], [1, 2, 13, 14, 15, 16, 17, 18], null, null, null];
    for (let r = 3; r < 6; r++) rows[r] = Array.from({ length: 18 }, (_, i) => i + 1);
    const nonmetal = { '0,1': 1, '1,14': 1, '1,15': 1, '1,16': 1, '1,17': 1, '2,15': 1, '2,16': 1, '2,17': 1, '3,16': 1, '3,17': 1, '4,17': 1 };
    const metalloid = { '1,13': 1, '2,14': 1, '3,14': 1, '3,15': 1, '4,15': 1, '4,16': 1 };
    const S = 17, X0 = 34, Y0 = 34;
    let o = '';
    rows.forEach((cols, r) => cols.forEach(c => {
      let fill = 'color-mix(in srgb, var(--matte) 30%, var(--surface))';
      if (mode === 'plain' || look === 'plain') fill = SURF;
      else if (c === 18) fill = 'color-mix(in srgb, var(--accent) 55%, var(--surface))';
      else if (nonmetal[r + ',' + c]) fill = 'color-mix(in srgb, var(--kemi) 55%, var(--surface))';
      else if (metalloid[r + ',' + c]) fill = 'color-mix(in srgb, var(--hl) 90%, var(--surface))';
      if (mode === 'groups' && (c === 1 || c === 17)) fill = c === 1 ? 'color-mix(in srgb, var(--fysik) 60%, var(--surface))' : 'color-mix(in srgb, var(--svenska) 55%, var(--surface))';
      o += `<rect x="${X0 + (c - 1) * S}" y="${Y0 + r * S}" width="${S - 2}" height="${S - 2}" rx="2" fill="${fill}"/>`;
    }));
    if (mode === 'en' || mode === 'radius') {
      const col = mode === 'en' ? 'var(--kemi)' : 'var(--fysik)';
      o += `<defs><marker id="ah-${mode}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker></defs>`;
      if (mode === 'en') o += `<line x1="${X0 + 30}" y1="${Y0 + 96}" x2="${X0 + 268}" y2="${Y0 + 6}" stroke="${col}" stroke-width="4" marker-end="url(#ah-en)"/>`;
      else o += `<line x1="${X0 + 268}" y1="${Y0 + 6}" x2="${X0 + 30}" y2="${Y0 + 96}" stroke="${col}" stroke-width="4" marker-end="url(#ah-radius)"/>`;
      o += T(X0 + 153, Y0 + 122, mode === 'en' ? 'Elektronegativiteten ökar uppåt och åt höger' : 'Atomradien ökar nedåt och åt vänster', { size: 12, weight: 700, fill: col });
    }
    o += T(X0 + 153, 18, 'Grupp 1 → 18 (kolumner)', { size: 11, fill: N });
    o += `<text x="16" y="${Y0 + 52}" font-size="11" fill="${N}" font-family="var(--f-body)" text-anchor="middle" transform="rotate(-90 16 ${Y0 + 52})">Period 1 → 6 (rader)</text>`;
    return `<svg viewBox="0 0 350 ${mode === 'en' || mode === 'radius' ? 166 : 150}" role="img" aria-label="Periodiska systemet förenklat">${o}</svg>`;
  }


  // ---- Generella figurverktyg (används av alla kurser) ----
  let _uid = 0;
  const arrowDef = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
  const niceStep = r => { const raw = r / 6, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  const fmt = v => (Math.abs(v) < 1e-9 ? '0' : String(+v.toFixed(3)).replace('.', ',').replace('-', '−'));
  // Koordinatsystem med grafer, skuggade ytor, punkter, sträckor och text
  function graph({ w = 330, h = 230, xr, yr, fns = [], shade = [], points = [], segs = [], labels = [], xlabel = 'x', ylabel = 'y', xstep, ystep, noTicks }) {
    const id = 'g' + (++_uid), pad = { l: 36, r: 16, t: 14, b: 30 };
    const X = x => pad.l + (x - xr[0]) / (xr[1] - xr[0]) * (w - pad.l - pad.r);
    const Y = y => h - pad.b - (y - yr[0]) / (yr[1] - yr[0]) * (h - pad.t - pad.b);
    const sx = xstep || niceStep(xr[1] - xr[0]), sy = ystep || niceStep(yr[1] - yr[0]);
    let o = `<defs><clipPath id="${id}c"><rect x="${pad.l}" y="${pad.t}" width="${w - pad.l - pad.r}" height="${h - pad.t - pad.b}"/></clipPath>${arrowDef(id + 'a', INK)}${arrowDef(id + 'b', 'var(--accent)')}${arrowDef(id + 'r', 'var(--fysik)')}${arrowDef(id + 'k', 'var(--kemi)')}</defs>`;
    for (let x = Math.ceil(xr[0] / sx) * sx; x <= xr[1] + 1e-9; x += sx) { o += `<line x1="${X(x)}" y1="${pad.t}" x2="${X(x)}" y2="${h - pad.b}" stroke="${LINE}" stroke-width=".7"/>`; if (!noTicks && Math.abs(x) > 1e-9) o += T(X(x), h - pad.b + 14, fmt(x), { size: 9, fill: N }); }
    for (let y = Math.ceil(yr[0] / sy) * sy; y <= yr[1] + 1e-9; y += sy) { o += `<line x1="${pad.l}" y1="${Y(y)}" x2="${w - pad.r}" y2="${Y(y)}" stroke="${LINE}" stroke-width=".7"/>`; if (!noTicks && Math.abs(y) > 1e-9) o += T(pad.l - 5, Y(y) + 3, fmt(y), { size: 9, fill: N, anchor: 'end' }); }
    const ax = Math.min(Math.max(0, yr[0]), yr[1]), ay = Math.min(Math.max(0, xr[0]), xr[1]);
    o += `<line x1="${pad.l}" y1="${Y(ax)}" x2="${w - pad.r + 6}" y2="${Y(ax)}" stroke="${INK}" stroke-width="1.3" marker-end="url(#${id}a)"/>`;
    o += `<line x1="${X(ay)}" y1="${h - pad.b}" x2="${X(ay)}" y2="${pad.t - 6}" stroke="${INK}" stroke-width="1.3" marker-end="url(#${id}a)"/>`;
    o += T(w - pad.r, Y(ax) - 6, xlabel, { size: 11, anchor: 'end', weight: 700 }) + T(X(ay) + 6, pad.t + 4, ylabel, { size: 11, anchor: 'start', weight: 700 });
    let g = '';
    shade.forEach(sh => {
      const n = 80, a = sh.a, b = sh.b, top = [], bot = [];
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; top.push(`${X(x).toFixed(1)},${Y(sh.f(x)).toFixed(1)}`); bot.unshift(`${X(x).toFixed(1)},${Y(sh.g ? sh.g(x) : 0).toFixed(1)}`); }
      g += `<polygon points="${top.concat(bot).join(' ')}" fill="${sh.color || 'var(--accent)'}" opacity="${sh.opacity || .25}"/>`;
    });
    fns.forEach(fn => {
      const n = 240; let d = '', pen = false;
      for (let i = 0; i <= n; i++) {
        const x = (fn.from ?? xr[0]) + ((fn.to ?? xr[1]) - (fn.from ?? xr[0])) * i / n, y = fn.f(x);
        if (!isFinite(y) || y < yr[0] - (yr[1] - yr[0]) || y > yr[1] + (yr[1] - yr[0])) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(y).toFixed(1) + ' '; pen = true;
      }
      g += `<path d="${d}" fill="none" stroke="${fn.color || 'var(--accent)'}" stroke-width="${fn.width || 2.4}" ${fn.dash ? `stroke-dasharray="${fn.dash}"` : ''}/>`;
    });
    segs.forEach(sg => { const m = sg.arrow ? `marker-end="url(#${id}${sg.arrow})"` : ''; g += `<line x1="${X(sg.x1)}" y1="${Y(sg.y1)}" x2="${X(sg.x2)}" y2="${Y(sg.y2)}" stroke="${sg.color || INK}" stroke-width="${sg.width || 1.6}" ${sg.dash ? `stroke-dasharray="${sg.dash}"` : ''} ${m}/>`; });
    o += `<g clip-path="url(#${id}c)">${g}</g>`;
    points.forEach(pt => { o += `<circle cx="${X(pt.x)}" cy="${Y(pt.y)}" r="${pt.r || 4.5}" fill="${pt.color || INK}"/>`; if (pt.label) o += T(X(pt.x) + (pt.dx ?? 8), Y(pt.y) + (pt.dy ?? -8), pt.label, { size: 11, anchor: pt.anchor || 'start', weight: 700, fill: pt.color || INK }); });
    labels.forEach(lb => { o += T(X(lb.x), Y(lb.y), lb.text, { size: lb.size || 11, anchor: lb.anchor || 'middle', weight: lb.weight || 700, fill: lb.color || INK }); });
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Graf">${o}</svg>`;
  }
  // Molekyler: atomer som cirklar, bindningar som streck
  function mol({ w = 300, h = 160, atoms, bonds = [], texts = [], arrows = [] }) {
    const id = 'm' + (++_uid);
    const COL = { H: 'var(--surface-2)', C: '#3b4252', O: 'var(--bad)', N: 'var(--accent)', Cl: 'var(--kemi)', Na: 'var(--fysik)', S: 'var(--hl)', e: 'var(--accent)', M: 'var(--matte)' };
    const TXT = { H: INK, C: '#fff', O: '#fff', N: 'var(--accent-ink)', Cl: '#0e1320', Na: '#fff', S: INK, M: '#fff' };
    let o = `<defs>${arrowDef(id + 'a', INK)}</defs>`;
    bonds.forEach(([a, b, type = 1]) => {
      const A = atoms[a], B = atoms[b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), nx = -dy / L * 4, ny = dx / L * 4;
      if (type === 'h') o += `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="var(--kemi)" stroke-width="2.2" stroke-dasharray="3 4"/>`;
      else { const offs = type === 2 ? [-1, 1] : type === 3 ? [-1.6, 0, 1.6] : [0]; offs.forEach(k => { o += `<line x1="${A.x + nx * k}" y1="${A.y + ny * k}" x2="${B.x + nx * k}" y2="${B.y + ny * k}" stroke="${INK}" stroke-width="2.4"/>`; }); }
    });
    atoms.forEach(at => {
      const r = at.r || (at.el === 'H' ? 12 : 17);
      o += `<circle cx="${at.x}" cy="${at.y}" r="${r}" fill="${at.fill || COL[at.el] || SURF}" stroke="${LINE}" stroke-width="1.2"/>`;
      o += T(at.x, at.y + 4.5, at.label || at.el, { size: r > 14 ? 13 : 11, weight: 700, fill: at.txt || TXT[at.el] || INK });
      if (at.charge) o += T(at.x + r * .85, at.y - r * .7, at.charge, { size: 11, weight: 700, fill: at.cc || INK });
    });
    texts.forEach(t => { o += T(t.x, t.y, t.text, { size: t.size || 12, anchor: t.anchor || 'middle', weight: t.weight || 700, fill: t.color || INK }); });
    arrows.forEach(a => { o += `<line x1="${a.x1}" y1="${a.y1}" x2="${a.x2}" y2="${a.y2}" stroke="${a.color || INK}" stroke-width="${a.width || 2}" ${a.dash ? `stroke-dasharray="${a.dash}"` : ''} marker-end="url(#${id}a)"/>`; });
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Molekyl">${o}</svg>`;
  }
  // HTML-figurer: flödesschema, tidslinje och kort
  const flow = items => `<div class="flow">${items.map(it => typeof it === 'string' ? `<span class="farrow">${it}</span>` : `<span class="fbox" style="${it.c ? `border-color:${it.c}` : ''}"><b>${it.t}</b>${it.s ? `<small>${it.s}</small>` : ''}</span>`).join('')}</div>`;
  const timeline = items => `<ol class="tl">${items.map(it => `<li style="--c:${it.c || 'var(--accent)'}"><span class="tl-when">${it.when}</span><b>${it.t}</b>${it.s ? `<span>${it.s}</span>` : ''}</li>`).join('')}</ol>`;
  const cards = items => `<div class="lcards">${items.map(it => `<div class="lcard" style="--c:${it.c || 'var(--accent)'}"><b>${it.t}</b><span>${it.s}</span></div>`).join('')}</div>`;
  window.LH = { T, atom, legend, fig, ptSchema, graph, mol, flow, timeline, cards, E, P, N, INK, LINE, SURF };

  window.LEARN_FIG = Object.assign(window.LEARN_FIG || {}, {
    'atom-kol': () => fig(atom({ p: 6, n: 6, shells: [2, 4], label: 'Kolatom (C)' }) + legend([[P, 'Proton (+)'], [N, 'Neutron (ingen laddning)'], [E, 'Elektron (−)']]),
      'En kolatom har 6 protoner och 6 neutroner i kärnan. Runt kärnan finns 6 elektroner: 2 i första skalet och 4 i andra. (Bilden är inte skalenlig. I verkligheten är kärnan ungefär 100 000 gånger mindre än atomen.)'),
    'notation': () => fig(`<svg viewBox="0 0 340 170" role="img" aria-label="Hur man skriver en isotop">
      ${T(170, 108, 'C', { size: 64, weight: 700 })}
      ${T(128, 66, '12', { size: 24, weight: 700, fill: 'var(--fysik)' })}
      ${T(132, 122, '6', { size: 24, weight: 700, fill: 'var(--kemi)' })}
      <line x1="112" y1="58" x2="64" y2="36" stroke="var(--fysik)" stroke-width="2"/>${T(60, 28, 'Masstal = protoner + neutroner', { size: 11, anchor: 'start', fill: 'var(--fysik)', weight: 700 })}
      <line x1="118" y1="120" x2="70" y2="146" stroke="var(--kemi)" stroke-width="2"/>${T(16, 160, 'Atomnummer = antal protoner', { size: 11, anchor: 'start', fill: 'var(--kemi)', weight: 700 })}
      <line x1="200" y1="88" x2="248" y2="70" stroke="${N}" stroke-width="2"/>${T(252, 66, 'Kemiskt tecken', { size: 11, anchor: 'start', fill: N, weight: 700 })}
    </svg>`, 'Så skrivs en isotop. Masstalet står uppe till vänster och atomnumret nere till vänster.'),
    'isotoper': () => fig(`<div class="fig-row tri">${[6, 7, 8].map(nn => atom({ p: 6, n: nn, shells: [], label: `kol-${6 + nn}`, w: 140, h: 110, cy: 66 })).join('')}</div>`
      + legend([[P, 'Proton'], [N, 'Neutron']]), 'Tre isotoper av kol. Alla har 6 protoner (därför är det kol), men 6, 7 eller 8 neutroner. Kol-14 används för att datera gamla fynd.'),
    'skal-na-cl': () => fig(`<div class="fig-row">${atom({ shells: [2, 8, 1], simple: '11+', label: 'Natrium (Na) 2, 8, 1', w: 260, h: 230 })}${atom({ shells: [2, 8, 7], simple: '17+', label: 'Klor (Cl) 2, 8, 7', w: 260, h: 230 })}</div>`,
      'Natrium har 1 valenselektron och klor har 7. Det yttersta skalet bestämmer hur atomen reagerar.'),
    'jon-na-cl': () => fig(`<div class="fig-row ion">${atom({ shells: [2, 8, 1], simple: '11+', label: 'Na', w: 220, h: 220 })}<div class="fig-arrow">→<small>avger 1 e⁻</small></div>${atom({ shells: [2, 8], simple: '11+', label: 'Na⁺', w: 220, h: 220 })}</div>
      <div class="fig-row ion">${atom({ shells: [2, 8, 7], simple: '17+', label: 'Cl', w: 220, h: 220 })}<div class="fig-arrow">→<small>tar upp 1 e⁻</small></div>${atom({ shells: [2, 8, 8], simple: '17+', label: 'Cl⁻', w: 220, h: 220 })}</div>`,
      'Natrium blir av med sin enda valenselektron och får ett fullt yttre skal: Na⁺. Klor tar upp en elektron och fyller sitt skal: Cl⁻. Båda får ädelgasstruktur.'),
    'pt-karta': () => fig(ptSchema('types') + legend([['color-mix(in srgb, var(--matte) 30%, var(--surface))', 'Metaller'], ['color-mix(in srgb, var(--hl) 90%, var(--surface))', 'Halvmetaller'], ['color-mix(in srgb, var(--kemi) 55%, var(--surface))', 'Icke-metaller'], ['color-mix(in srgb, var(--accent) 55%, var(--surface))', 'Ädelgaser']]),
      'Metallerna finns till vänster och i mitten, icke-metallerna uppe till höger och ädelgaserna längst till höger.'),
    'pt-trender': () => fig(`<div class="fig-row stack">${ptSchema('en', 'plain')}${ptSchema('radius', 'plain')}</div>`, 'Elektronegativiteten ökar uppåt och åt höger (fluor är högst). Atomradien ökar nedåt och åt vänster.')
  });

  // ---------------------------------------------------------------------------
  window.LEARN = window.LEARN || {};
  Object.assign(window.LEARN, {
    'Kemi 1': {
      0: {
        minutes: 10,
        why: 'Allt i kemin bygger på atomen. Förstår du hur en atom är byggd kan du förklara varför ämnen reagerar, vilka joner som bildas och hur periodiska systemet fungerar. Det här kapitlet är grunden för resten av kursen.',
        sections: [
          { h: 'Allt består av atomer', body: 'Allt omkring dig, luften, vattnet, din telefon och du själv, är [[materia]]. All materia består av pyttesmå byggstenar som kallas [[atomer|atom]].\n\nDet finns ungefär 118 olika sorters atomer. Ett ämne som bara består av en sorts atom kallas ett [[grundämne]], till exempel syre, järn eller guld. Varje grundämne har ett [[kemiskt tecken]] på en eller två bokstäver: **H** är väte, **O** är syre, **C** är kol och **Na** är natrium (från latinets *natrium*).\n\nAtomer är otroligt små. En enda vattendroppe innehåller ungefär 5 000 000 000 000 000 000 000 atomer.' },
          { h: 'Atomens byggnad', body: 'En atom består av två delar:\n\n- I mitten finns [[atomkärnan|atomkärna]]. Den är liten men innehåller nästan all massa. Kärnan består av [[protoner|proton]] och [[neutroner|neutron]].\n- Runt kärnan rör sig [[elektroner|elektron]].\n\nDe tre partiklarna har olika laddning:\n\n| Partikel | Laddning | Var? |\n|---|---|---|\n| Proton | positiv (+) | i kärnan |\n| Neutron | ingen | i kärnan |\n| Elektron | negativ (−) | runt kärnan |\n\nI en vanlig atom finns **lika många elektroner som protoner**. Plus och minus tar då ut varandra, och atomen är **neutral**.\n\n**Jämförelse:** Om atomkärnan vore lika stor som en ärta mitt på en fotbollsplan, skulle elektronerna röra sig ute vid läktarna. Atomen är nästan bara tomrum.', fig: 'atom-kol' },
          { h: 'Atomnummer och masstal', body: 'Två tal beskriver en atom:\n\n- [[Atomnumret|atomnummer]] är **antalet protoner**. Det bestämmer vilket grundämne det är. Alla atomer med 6 protoner är kol, alla med 8 är syre.\n- [[Masstalet|masstal]] är **protoner + neutroner**, alltså antalet partiklar i kärnan.\n\nAntalet neutroner får du alltså fram så här:\n\n**neutroner = masstal − atomnummer**\n\n**Exempel:** Natrium har atomnummer 11 och masstal 23. Då har atomen 11 protoner, 23 − 11 = 12 neutroner, och 11 elektroner (eftersom den är neutral).', fig: 'notation' },
          { h: 'Isotoper', body: 'Atomer av samma grundämne har alltid samma antal protoner, men antalet neutroner kan variera. Sådana varianter kallas [[isotoper|isotop]].\n\nKol finns till exempel som kol-12, kol-13 och kol-14. Siffran är masstalet. Isotoperna beter sig likadant kemiskt, eftersom de har lika många elektroner, men de väger olika mycket.\n\nI periodiska systemet står en [[genomsnittlig atommassa|atommassa]] för varje grundämne, till exempel 35,45 u för klor. Den är ett **viktat medelvärde** av isotoperna, där den vanligaste isotopen väger tyngst. Därför är värdet sällan ett heltal.', fig: 'isotoper' },
          { h: 'Elektronskal och valenselektroner', body: 'Elektronerna ligger i [[elektronskal|elektronskal]] runt kärnan, ungefär som lager i en lök. Varje skal rymmer ett visst antal elektroner. För de första 20 grundämnena gäller:\n\n- skal 1 rymmer **2** elektroner\n- skal 2 rymmer **8**\n- skal 3 rymmer **8** (för de första 20 grundämnena)\n\nSkalen fylls inifrån och ut. Natrium med 11 elektroner får **2, 8, 1**.\n\nElektronerna i det yttersta skalet kallas [[valenselektroner|valenselektron]]. De är viktigast i kemin, eftersom det är de som deltar när atomer reagerar.\n\nAtomer med fullt yttre skal, som neon (2, 8), är mycket stabila. Det kallas [[ädelgasstruktur]]. Många atomer reagerar för att få just det.', fig: 'skal-na-cl' },
          { h: 'Joner', body: 'En atom kan bli av med eller ta upp elektroner för att få ädelgasstruktur. Då stämmer inte längre antalet protoner och elektroner, och atomen blir laddad. En laddad atom kallas en [[jon]].\n\n- **[[Metaller|metall]]** har få valenselektroner och **avger** dem. De blir **positiva joner**. Natrium (2, 8, 1) avger 1 elektron och blir **Na⁺**.\n- **[[Icke-metaller|icke-metall]]** har många valenselektroner och **tar upp** fler. De blir **negativa joner**. Klor (2, 8, 7) tar upp 1 elektron och blir **Cl⁻**.\n\nObservera: det är bara **elektronerna** som ändras. Antalet protoner är alltid detsamma, annars skulle det bli ett annat grundämne.\n\n**Snabbregel:** grupp 1 → +, grupp 2 → 2+, grupp 16 → 2−, grupp 17 → −.', fig: 'jon-na-cl' },
          { h: 'Periodiska systemet', body: '[[Periodiska systemet]] ordnar alla grundämnen efter atomnummer, men det är också smart byggt:\n\n- En rad kallas en [[period]]. Periodens nummer visar **hur många elektronskal** atomen har. Natrium står i period 3 och har tre skal.\n- En kolumn kallas en [[grupp]]. Grundämnen i samma grupp har **lika många valenselektroner** och liknar därför varandra kemiskt. Grupp 1 och 2 har 1 och 2 valenselektroner. Grupp 13–18 har gruppnumret minus 10, alltså 3–8.\n\nNågra grupper har egna namn:\n\n- Grupp 1: **alkalimetaller** (mycket reaktiva, till exempel natrium)\n- Grupp 17: **halogener** (till exempel klor)\n- Grupp 18: **[[ädelgaser|ädelgas]]** (reagerar nästan inte alls)\n\nMetallerna står till vänster och i mitten, icke-metallerna uppe till höger.', fig: 'pt-karta', pt: true },
          { h: 'Trender i periodiska systemet', body: 'Eftersom systemet är ordnat efter atomernas byggnad kan man se mönster, så kallade trender:\n\n- [[Atomradien|atomradie]] **ökar nedåt** i en grupp, eftersom atomerna får fler skal. Den **minskar åt höger** i en period, eftersom fler protoner drar hårdare i elektronerna.\n- [[Elektronegativiteten|elektronegativitet]], hur hårt en atom drar i elektroner i en bindning, **ökar uppåt och åt höger**. Fluor har högst elektronegativitet av alla.\n\nTrenderna förklarar mycket i nästa kapitel, om kemisk bindning.', fig: 'pt-trender' }
        ],
        examples: [
          { q: 'Hur många protoner, neutroner och elektroner har en klor-35-atom? Klor har atomnummer 17.', a: '1. **Protoner = atomnumret = 17.**\n2. **Neutroner = masstal − atomnummer = 35 − 17 = 18.**\n3. Atomen är neutral, så **elektroner = protoner = 17.**\n\n**Svar:** 17 protoner, 18 neutroner och 17 elektroner.' },
          { q: 'Magnesium har atomnummer 12. Vilken elektronfördelning har atomen, och vilken jon bildar den?', a: '1. 12 elektroner fördelas: 2 i skal 1, 8 i skal 2, och 2 i skal 3 → **2, 8, 2**.\n2. Magnesium har 2 valenselektroner. Det är lättast att **avge** dem.\n3. Då blir det 2 fler protoner än elektroner, alltså laddningen **2+**.\n\n**Svar:** 2, 8, 2 och jonen **Mg²⁺**.' },
          { q: 'Klor består av ungefär 76 % klor-35 och 24 % klor-37. Beräkna den genomsnittliga atommassan.', a: '1. Multiplicera varje isotops massa med dess andel: 0,76 · 35 = 26,6 och 0,24 · 37 = 8,88.\n2. Addera: 26,6 + 8,88 = 35,48.\n\n**Svar:** cirka **35,5 u**. Det stämmer med periodiska systemet (35,45 u).' }
        ],
        mistakes: [
          'Att blanda ihop **atomnummer** (bara protoner) och **masstal** (protoner + neutroner).',
          'Att tro att neutronerna påverkar laddningen. Neutroner har **ingen** laddning.',
          'Att tro att en jon bildas genom att antalet protoner ändras. Det är **bara elektronerna** som flyttas.',
          'Att glömma att elektroner = protoner bara gäller **neutrala atomer**, inte joner.',
          'Att räkna genomsnittlig atommassa som ett vanligt medelvärde i stället för ett **viktat** medelvärde.'
        ],
        summary: [
          'Atomen har en kärna med protoner (+) och neutroner (0), och elektroner (−) runt kärnan.',
          'Atomnummer = antal protoner. Masstal = protoner + neutroner.',
          'Isotoper har samma antal protoner men olika antal neutroner.',
          'Elektronerna ligger i skal (2, 8, 8 …). Valenselektronerna i yttersta skalet styr hur atomen reagerar.',
          'Metaller avger elektroner och blir positiva joner. Icke-metaller tar upp elektroner och blir negativa joner.',
          'Period = antal skal. Grupp = antal valenselektroner (och liknande egenskaper).'
        ],
        terms: {
          'materia': 'Allt som har massa och tar plats, till exempel luft, vatten och metaller.',
          'atom': 'Den minsta byggstenen i ett grundämne. Består av en kärna med protoner och neutroner, och elektroner runt kärnan.',
          'grundämne': 'Ett ämne som bara består av en sorts atomer, till exempel syre (O) eller järn (Fe). Det finns ungefär 118 grundämnen.',
          'kemiskt tecken': 'En förkortning på en eller två bokstäver för ett grundämne, till exempel H för väte och Na för natrium.',
          'atomkärna': 'Atomens mitt. Den är mycket liten men innehåller nästan all massa, i form av protoner och neutroner.',
          'proton': 'En positivt laddad partikel i atomkärnan. Antalet protoner (atomnumret) bestämmer vilket grundämne det är.',
          'neutron': 'En partikel i atomkärnan som saknar laddning. Den väger ungefär lika mycket som en proton.',
          'elektron': 'En mycket lätt, negativt laddad partikel som rör sig runt atomkärnan i elektronskal.',
          'atomnummer': 'Antalet protoner i atomkärnan. Står i periodiska systemet och bestämmer vilket grundämne det är.',
          'masstal': 'Antalet protoner + neutroner i atomkärnan.',
          'isotop': 'Varianter av samma grundämne med samma antal protoner men olika antal neutroner, till exempel kol-12 och kol-14.',
          'atommassa': 'Hur mycket en atom väger, mätt i enheten u. I periodiska systemet står ett viktat medelvärde av grundämnets isotoper.',
          'elektronskal': 'De ”lager” runt kärnan där elektronerna finns. Skal 1 rymmer 2 elektroner, skal 2 och 3 rymmer 8 (för de första 20 grundämnena).',
          'valenselektron': 'En elektron i atomens yttersta skal. Valenselektronerna styr hur atomen reagerar och binder till andra atomer.',
          'ädelgasstruktur': 'Att ha ett fullt yttersta elektronskal, som ädelgaserna. Det är ett mycket stabilt läge som atomer gärna vill nå.',
          'jon': 'En atom (eller grupp av atomer) som har fått en laddning genom att avge eller ta upp elektroner.',
          'metall': 'Grundämnen till vänster och i mitten av periodiska systemet. De leder ström, är ofta blanka och avger gärna elektroner.',
          'icke-metall': 'Grundämnen uppe till höger i periodiska systemet, till exempel syre och klor. De tar gärna upp elektroner.',
          'periodiska systemet': 'En tabell där alla grundämnen är ordnade efter atomnummer, i rader (perioder) och kolumner (grupper).',
          'period': 'En rad i periodiska systemet. Periodens nummer visar hur många elektronskal atomerna har.',
          'grupp': 'En kolumn i periodiska systemet. Grundämnen i samma grupp har lika många valenselektroner och liknande egenskaper.',
          'ädelgas': 'Grundämnena i grupp 18, till exempel helium och neon. De har fullt yttre skal och reagerar nästan aldrig.',
          'atomradie': 'Hur stor en atom är, mätt från kärnan till de yttersta elektronerna.',
          'elektronegativitet': 'Ett mått på hur hårt en atom drar i elektronerna i en kemisk bindning. Fluor har högst.'
        }
      }
    }
  });
})();
