// Kemi 1, kapitel 2–6. Kapitel 1 finns i learn.js.
(function () {
  const { T, graph, mol, flow, fig, legend, cards } = window.LH;
  const INK = 'var(--ink)', N = 'var(--muted)';

  // ---------- Figurer ----------
  function jongitter() {
    const atoms = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
      const na = (r + c) % 2 === 0;
      atoms.push({ x: 30 + c * 40, y: 30 + r * 40, el: na ? 'Na' : 'Cl', r: na ? 11 : 16, label: na ? 'Na⁺' : 'Cl⁻' });
    }
    return mol({ w: 300, h: 180, atoms });
  }
  function kolvate(name) {
    const H = (x, y) => ({ x, y, el: 'H' }), C = (x, y) => ({ x, y, el: 'C' });
    const d = {
      metan: { atoms: [C(75, 70), H(75, 25), H(75, 115), H(30, 70), H(120, 70)], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
      etan: { atoms: [C(55, 70), C(105, 70), H(55, 25), H(55, 115), H(15, 70), H(105, 25), H(105, 115), H(145, 70)], bonds: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [1, 7]] },
      eten: { atoms: [C(55, 70), C(105, 70), H(25, 35), H(25, 105), H(135, 35), H(135, 105)], bonds: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]] },
      etyn: { atoms: [C(55, 70), C(105, 70), H(15, 70), H(145, 70)], bonds: [[0, 1, 3], [0, 2], [1, 3]] }
    }[name];
    return mol({ w: 160, h: 150, ...d, texts: [{ x: 80, y: 145, text: name[0].toUpperCase() + name.slice(1), size: 13 }] });
  }
  function energidiagram(exo) {
    const a = exo ? 6 : 2, b = exo ? 2 : 6;
    const f = x => x < 2 ? a : x > 4 ? b : a + (b - a) * (x - 2) / 2 + 3.6 * Math.sin(Math.PI * (x - 2) / 2);
    const top = Math.max(...Array.from({ length: 101 }, (_, i) => f(2 + i * 0.02)));
    return graph({
      w: 300, h: 220, xr: [0, 6], yr: [0, 11], fns: [{ f, color: exo ? 'var(--fysik)' : 'var(--accent)' }], noTicks: true, xlabel: 'reaktionens förlopp', ylabel: 'energi',
      segs: [{ x1: 1, y1: a, x2: 1, y2: top, color: N, dash: '4 3', arrow: 'a' }, { x1: 5.2, y1: a, x2: 5.2, y2: b + (exo ? 0.15 : -0.15), color: exo ? 'var(--fysik)' : 'var(--accent)', arrow: exo ? 'r' : 'b', width: 2.4 }, { x1: 4, y1: a, x2: 5.6, y2: a, color: N, dash: '3 3' }],
      labels: [{ x: 1, y: a - 0.9, text: 'reaktanter', size: 10 }, { x: 5, y: b - 0.9 + (exo ? 0 : 1.8), text: 'produkter', size: 10 }, { x: 1.15, y: top + 0.5, text: 'aktiveringsenergi', size: 9, anchor: 'start', color: N }, { x: 5.4, y: (a + b) / 2, text: exo ? 'ΔH < 0' : 'ΔH > 0', size: 11, anchor: 'end', color: exo ? 'var(--fysik)' : 'var(--accent)' }]
    });
  }
  const PH = [[1, 'Magsyra'], [2.5, 'Citron'], [5, 'Kaffe'], [7, 'Vatten'], [9, 'Bakpulver'], [11.5, 'Ammoniak'], [13.5, 'Propplösare']];

  Object.assign(window.LEARN_FIG, {
    'k-jongitter': () => fig(jongitter() + legend([['var(--fysik)', 'Natriumjon Na⁺'], ['var(--kemi)', 'Kloridjon Cl⁻']]), 'Ett jongitter av natriumklorid (koksalt). Varje positiv jon omges av negativa joner och tvärtom. Det finns inga separata ”molekyler”.'),
    'k-kovalent': () => fig(`<div class="fig-row">${mol({ w: 170, h: 130, atoms: [{ x: 60, y: 60, el: 'H' }, { x: 110, y: 60, el: 'H' }], bonds: [[0, 1]], texts: [{ x: 85, y: 40, text: '••', size: 14, color: 'var(--accent)' }, { x: 85, y: 115, text: 'H₂: delar ett elektronpar', size: 11 }] })}${mol({ w: 200, h: 150, atoms: [{ x: 100, y: 55, el: 'O' }, { x: 55, y: 100, el: 'H' }, { x: 145, y: 100, el: 'H' }], bonds: [[0, 1], [0, 2]], texts: [{ x: 100, y: 28, text: '••', size: 14, color: 'var(--accent)' }, { x: 70, y: 52, text: '••', size: 14, color: 'var(--accent)' }, { x: 100, y: 140, text: 'H₂O: två bindande elektronpar', size: 11 }] })}</div>`, 'Vid kovalent bindning delar atomerna elektronpar. Strecken är delade elektronpar. Prickarna är elektronpar som inte används i en bindning (fria elektronpar).'),
    'k-polar': () => fig(`<div class="fig-row">${mol({ w: 200, h: 150, atoms: [{ x: 100, y: 60, el: 'O' }, { x: 55, y: 105, el: 'H' }, { x: 145, y: 105, el: 'H' }], bonds: [[0, 1], [0, 2]], texts: [{ x: 100, y: 28, text: 'δ−', size: 15, color: 'var(--bad)' }, { x: 40, y: 135, text: 'δ+', size: 15, color: 'var(--accent)' }, { x: 160, y: 135, text: 'δ+', size: 15, color: 'var(--accent)' }] })}${mol({ w: 220, h: 150, atoms: [{ x: 50, y: 70, el: 'O' }, { x: 110, y: 70, el: 'C' }, { x: 170, y: 70, el: 'O' }], bonds: [[0, 1, 2], [1, 2, 2]], arrows: [{ x1: 100, y1: 110, x2: 45, y2: 110, color: 'var(--bad)' }, { x1: 120, y1: 110, x2: 175, y2: 110, color: 'var(--bad)' }], texts: [{ x: 110, y: 140, text: 'CO₂: dragen tar ut varandra', size: 11 }] })}</div>`, 'Vatten är vinklat. Syre drar mer i elektronerna och blir lite negativt (δ−), väteatomerna lite positiva (δ+). Molekylen är polär. Koldioxid är rak, så de två dragen tar ut varandra och molekylen är opolär.'),
    'k-metall': () => {
      const atoms = []; const texts = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) atoms.push({ x: 35 + c * 46, y: 35 + r * 46, el: 'M', label: '+', r: 15 });
      [[58, 58], [150, 58], [242, 58], [104, 104], [196, 104], [12, 81], [288, 81], [104, 12], [196, 12], [58, 150], [150, 150], [242, 150]].forEach(([x, y]) => texts.push({ x, y: y + 4, text: '−', size: 13, color: 'var(--accent)' }));
      return fig(mol({ w: 300, h: 160, atoms, texts }), 'Metallbindning: positiva metalljoner (+) i ett ”hav” av fria elektroner (−) som kan röra sig mellan jonerna. Därför leder metaller ström.');
    },
    'k-vatebindning': () => fig(mol({ w: 320, h: 170, atoms: [{ x: 70, y: 70, el: 'O' }, { x: 40, y: 105, el: 'H' }, { x: 110, y: 90, el: 'H' }, { x: 170, y: 110, el: 'O' }, { x: 150, y: 145, el: 'H' }, { x: 210, y: 128, el: 'H' }, { x: 250, y: 60, el: 'O' }, { x: 290, y: 80, el: 'H' }, { x: 240, y: 22, el: 'H' }], bonds: [[0, 1], [0, 2], [3, 4], [3, 5], [6, 7], [6, 8], [2, 3, 'h'], [5, 6, 'h']], texts: [{ x: 160, y: 30, text: 'vätebindningar (streckade)', size: 11, color: 'var(--kemi)' }] }), 'Vätebindningar mellan vattenmolekyler: väteatomen (δ+) i en molekyl dras till syreatomen (δ−) i en annan. De är mycket starkare än vanliga van der Waals-krafter.'),
    'k-molbro': () => fig(flow([{ t: 'Massa m', s: 'gram (g)' }, '÷ M →<br>← · M', { t: 'Substansmängd n', s: 'mol', c: 'var(--accent)' }, '· N<sub>A</sub> →<br>← ÷ N<sub>A</sub>', { t: 'Antal partiklar N', s: 'st' }]) + flow([{ t: 'Koncentration c', s: 'mol/dm³' }, '· V →<br>← ÷ V', { t: 'Substansmängd n', s: 'mol', c: 'var(--accent)' }]), 'Substansmängden n (i mol) är ”navet”. Från massa delar du med molmassan. Från koncentration multiplicerar du med volymen.'),
    'k-balans': () => fig(`<div class="fig-row">${mol({ w: 360, h: 120, atoms: [{ x: 25, y: 40, el: 'H' }, { x: 50, y: 40, el: 'H' }, { x: 25, y: 85, el: 'H' }, { x: 50, y: 85, el: 'H' }, { x: 110, y: 62, el: 'O' }, { x: 140, y: 62, el: 'O' }, { x: 250, y: 40, el: 'O' }, { x: 222, y: 40, el: 'H' }, { x: 278, y: 40, el: 'H' }, { x: 250, y: 92, el: 'O' }, { x: 222, y: 92, el: 'H' }, { x: 278, y: 92, el: 'H' }], bonds: [[0, 1], [2, 3], [4, 5, 2], [6, 7], [6, 8], [9, 10], [9, 11]], texts: [{ x: 80, y: 68, text: '+', size: 18 }, { x: 185, y: 68, text: '→', size: 22 }, { x: 37, y: 115, text: '2 H₂', size: 12 }, { x: 125, y: 115, text: 'O₂', size: 12 }, { x: 250, y: 118, text: '2 H₂O', size: 12 }] })}</div>`, '2H₂ + O₂ → 2H₂O. Räkna atomerna: 4 H och 2 O på båda sidor. Atomer försvinner aldrig, de byter bara partner.'),
    'k-stok': () => fig(flow([{ t: '1. Massa', s: 'det du vet' }, '÷ M →', { t: '2. Mol', s: 'n = m/M', c: 'var(--accent)' }, 'förhållande →', { t: '3. Mol', s: 'det du söker', c: 'var(--accent)' }, '· M →', { t: '4. Massa', s: 'svaret' }]), 'Arbetsgången i stökiometri: gör om till mol, använd molförhållandet från reaktionsformeln, gör om tillbaka.'),
    'k-ph': () => fig(`<div class="phbar"><div class="phgrad"></div><div class="phticks">${Array.from({ length: 15 }, (_, i) => `<span>${i}</span>`).join('')}</div><div class="phlabels">${PH.map(([v, t]) => `<span style="left:${v / 14 * 100}%">${t}</span>`).join('')}</div><div class="phzones"><span>sur</span><span>neutral</span><span>basisk</span></div></div>`, 'pH-skalan. Under 7 är surt, 7 är neutralt och över 7 är basiskt. Varje steg är tio gånger skillnad: pH 3 är 10 gånger surare än pH 4.'),
    'k-protolys': () => fig(mol({ w: 360, h: 130, atoms: [{ x: 30, y: 60, el: 'H' }, { x: 62, y: 60, el: 'Cl' }, { x: 140, y: 60, el: 'O' }, { x: 118, y: 90, el: 'H' }, { x: 162, y: 90, el: 'H' }, { x: 255, y: 60, el: 'O', charge: '+' }, { x: 232, y: 90, el: 'H' }, { x: 278, y: 90, el: 'H' }, { x: 255, y: 26, el: 'H' }, { x: 330, y: 60, el: 'Cl', charge: '−' }], bonds: [[0, 1], [2, 3], [2, 4], [5, 6], [5, 7], [5, 8]], texts: [{ x: 95, y: 66, text: '+', size: 18 }, { x: 200, y: 66, text: '→', size: 22 }, { x: 300, y: 66, text: '+', size: 18 }, { x: 46, y: 120, text: 'HCl (syra)', size: 11 }, { x: 140, y: 120, text: 'H₂O (bas)', size: 11 }, { x: 255, y: 120, text: 'H₃O⁺', size: 11 }, { x: 330, y: 120, text: 'Cl⁻', size: 11 }] }), 'Protolys: saltsyran ger bort en proton (H⁺) till vattnet. Då bildas en oxoniumjon H₃O⁺ och en kloridjon Cl⁻.'),
    'k-titrering': () => fig(graph({ w: 320, h: 230, xr: [0, 50], yr: [0, 14], xlabel: 'tillsatt bas (cm³)', ylabel: 'pH', ystep: 2, xstep: 10, fns: [{ f: v => 7 + 6 * Math.tanh((v - 25) / 1.6), color: 'var(--accent)' }], points: [{ x: 25, y: 7, label: 'ekvivalenspunkt', color: 'var(--fysik)' }], segs: [{ x1: 0, y1: 7, x2: 50, y2: 7, color: N, dash: '4 4' }] }), 'Titrerkurva när en stark bas tillsätts till en stark syra. Vid ekvivalenspunkten har syran precis neutraliserats, och pH ändras snabbt.'),
    'k-redox': () => fig(flow([{ t: 'Zn', s: 'zinkatom' }, '→ avger 2 e⁻ →', { t: 'Zn²⁺', s: 'oxideras', c: 'var(--fysik)' }]) + flow([{ t: 'Cu²⁺', s: 'kopparjon' }, '→ tar upp 2 e⁻ →', { t: 'Cu', s: 'reduceras', c: 'var(--accent)' }]), 'I redoxreaktionen Zn + Cu²⁺ → Zn²⁺ + Cu flyttas två elektroner från zinkatomen till kopparjonen. Oxidation och reduktion sker alltid samtidigt.'),
    'k-spanning': () => fig(`<div class="series">${['K', 'Ca', 'Na', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'].map(m => `<span class="${m === 'H' ? 'h' : ''}">${m}</span>`).join('')}</div><div class="series-lbl"><span>← oädla: avger lätt elektroner</span><span>ädla: avger ogärna elektroner →</span></div>`, 'Spänningsserien. En metall kan tränga undan jonerna av metaller som står till höger om den. Metaller före väte (H) reagerar med syror och bildar vätgas.'),
    'k-galvanisk': () => fig(`<svg viewBox="0 0 340 210" role="img" aria-label="Galvanisk cell"><defs><marker id="kga" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/></marker></defs>
      <path d="M30 90 v100 h110 v-100" fill="color-mix(in srgb, var(--muted) 15%, transparent)" stroke="${INK}" stroke-width="2"/><path d="M200 90 v100 h110 v-100" fill="color-mix(in srgb, var(--accent) 18%, transparent)" stroke="${INK}" stroke-width="2"/>
      <rect x="72" y="60" width="20" height="110" fill="#9aa5bf"/><rect x="242" y="60" width="20" height="110" fill="#c47a3a"/>
      <path d="M120 120 v-40 h100 v40" fill="none" stroke="var(--hl)" stroke-width="12" stroke-linecap="round"/>
      <path d="M82 60 V25 H252 V60" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="167" cy="25" r="14" fill="var(--surface)" stroke="${INK}" stroke-width="2"/>${T(167, 30, 'V', { size: 13, weight: 700 })}
      <line x1="110" y1="14" x2="140" y2="14" stroke="var(--accent)" stroke-width="2" marker-end="url(#kga)"/>${T(125, 10, 'e⁻', { size: 10, fill: 'var(--accent)', weight: 700 })}
      ${T(82, 200, 'Zn (minuspol)', { size: 10, weight: 700 })}${T(252, 200, 'Cu (pluspol)', { size: 10, weight: 700 })}${T(167, 72, 'saltbrygga', { size: 10, fill: N })}
      ${T(55, 150, 'Zn²⁺', { size: 11 })}${T(290, 150, 'Cu²⁺', { size: 11 })}</svg>`, 'En galvanisk cell (Daniellcellen). Zink oxideras och skickar elektroner genom ledningen till kopparsidan, där kopparjoner reduceras. Saltbryggan sluter kretsen. Så fungerar ett batteri.'),
    'k-energi': () => fig(`<div class="fig-row stack">${energidiagram(true)}${energidiagram(false)}</div>`, 'Orange kurva: en exoterm reaktion. Produkterna har mindre energi, och skillnaden avges som värme. Blå kurva: en endoterm reaktion. Energi måste tillföras. Båda behöver aktiveringsenergi för att starta.'),
    'k-kolvaten': () => fig(`<div class="fig-row">${['metan', 'etan', 'eten', 'etyn'].map(kolvate).join('')}</div>`, 'Strukturformler. Metan och etan är alkaner (bara enkelbindningar). Eten är en alken (dubbelbindning). Etyn är en alkyn (trippelbindning). Kol gör alltid fyra bindningar.'),
    'k-funktionella': () => fig(`<div class="fig-row stack">${mol({ w: 240, h: 140, atoms: [{ x: 45, y: 70, el: 'C' }, { x: 105, y: 70, el: 'C' }, { x: 165, y: 70, el: 'O' }, { x: 205, y: 70, el: 'H' }, { x: 45, y: 28, el: 'H' }, { x: 45, y: 112, el: 'H' }, { x: 10, y: 70, el: 'H' }, { x: 105, y: 28, el: 'H' }, { x: 105, y: 112, el: 'H' }], bonds: [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]], texts: [{ x: 185, y: 40, text: '−OH', size: 12, color: 'var(--bad)' }, { x: 120, y: 135, text: 'Etanol (alkohol)', size: 11 }] })}${mol({ w: 240, h: 140, atoms: [{ x: 45, y: 80, el: 'C' }, { x: 110, y: 80, el: 'C' }, { x: 110, y: 28, el: 'O' }, { x: 170, y: 80, el: 'O' }, { x: 210, y: 80, el: 'H' }, { x: 45, y: 38, el: 'H' }, { x: 45, y: 122, el: 'H' }, { x: 10, y: 80, el: 'H' }], bonds: [[0, 1], [1, 2, 2], [1, 3], [3, 4], [0, 5], [0, 6], [0, 7]], texts: [{ x: 165, y: 35, text: '−COOH', size: 12, color: 'var(--bad)' }, { x: 120, y: 135, text: 'Ättiksyra (karboxylsyra)', size: 11 }] })}</div>`, 'Funktionella grupper ger ämnen deras egenskaper. Etanol har en −OH-grupp (alkohol). Ättiksyra har en −COOH-grupp (karboxylsyra).')
  });

  Object.assign(window.LEARN['Kemi 1'], {
    1: {
      minutes: 10,
      why: 'Kemisk bindning förklarar varför salt är hårt, varför vatten kokar vid 100 °C och varför olja och vatten inte blandas. När du förstår bindningar kan du förutsäga hur ämnen beter sig.',
      sections: [
        { h: 'Varför binder atomer till varandra?', body: 'De flesta atomer har inte fullt yttersta skal. De blir stabilare om de får [[ädelgasstruktur]], och det kan de få genom att binda till andra atomer.\n\nVilken sorts bindning som bildas beror på vilka atomer det är:\n\n| Atomer | Bindning | Exempel |\n|---|---|---|\n| metall + icke-metall | [[jonbindning]] | NaCl (koksalt) |\n| icke-metall + icke-metall | [[kovalent bindning]] | H₂O (vatten) |\n| metall + metall | [[metallbindning]] | Cu (koppar) |\n\nDe här tre kallas **starka bindningar**. De håller ihop atomerna inne i ett ämne.' },
        { h: 'Jonbindning', body: 'En metall och en icke-metall har väldigt olika lätt att släppa elektroner. Metallen **ger bort** elektroner och blir en positiv [[jon]]. Icke-metallen **tar emot** och blir en negativ jon. Plus och minus attraherar varandra. Det är jonbindning.\n\nJonerna ordnar sig i ett stort mönster, ett [[jongitter]]. Ämnet kallas en [[jonförening]] eller ett **salt**.\n\n**Formeln** skrivs så att laddningarna tar ut varandra. Magnesium bildar Mg²⁺ och klor bildar Cl⁻. Det behövs två Cl⁻ för varje Mg²⁺, så formeln blir **MgCl₂**.\n\nEgenskaper: jonföreningar har **hög smältpunkt**, är ofta **spröda** och **leder ström när de är smälta eller lösta i vatten**, eftersom jonerna då kan röra sig.', fig: 'k-jongitter' },
        { h: 'Kovalent bindning', body: 'När två icke-metaller möts vill båda ta emot elektroner. Ingen ger bort. I stället **delar** de på elektroner. Ett delat [[elektronpar]] är en [[kovalent bindning]]. Atomer som hålls ihop så bildar [[molekyler|molekyl]].\n\n- I **H₂** delar två väteatomer ett elektronpar.\n- I **H₂O** delar syre ett par med varje väteatom.\n- I **O₂** delar atomerna två par: en [[dubbelbindning]].\n\nMan ritar ofta molekyler med en [[elektronformel]] (Lewisstruktur): ett streck är ett delat elektronpar, och prickar är elektronpar som inte är bundna.', fig: 'k-kovalent' },
        { h: 'Polära och opolära bindningar', body: 'Om två **olika** atomer delar ett elektronpar drar den ena oftast hårdare. Det beror på [[elektronegativitet]]. I vatten drar syre hårdare än väte.\n\n- Syre blir lite negativt (**δ−**) och väte lite positivt (**δ+**).\n- En sådan bindning är [[polär]]. Lika atomer, som i H₂, ger en [[opolär]] bindning.\n\nOm hela molekylen får en plus-sida och en minus-sida kallas den en [[dipol]]. Det beror också på **formen**: vatten är vinklat och därför polärt, men koldioxid är rak, så dragen tar ut varandra och molekylen blir opolär.', fig: 'k-polar' },
        { h: 'Metallbindning', body: 'I en metall släpper atomerna sina valenselektroner. Kvar blir positiva metalljoner som ligger i ett ”hav” av fria elektroner, ett [[elektronmoln]]. Elektronerna håller ihop jonerna. Det är [[metallbindning]].\n\nDet förklarar metallernas egenskaper:\n\n- **Leder ström och värme:** de fria elektronerna kan röra sig.\n- **Går att forma:** jonerna kan glida förbi varandra utan att bindningen bryts.\n- **Glänser:** de fria elektronerna reflekterar ljus.', fig: 'k-metall' },
        { h: 'Krafter mellan molekyler', body: 'Inne i en molekyl är bindningarna starka. Men **mellan** molekylerna finns svagare krafter, [[intermolekylära krafter]]. Det är de som bryts när ett ämne smälter eller kokar.\n\nFrån svagast till starkast:\n\n1. [[van der Waals-krafter]] finns mellan alla molekyler. De blir starkare ju större molekylerna är.\n2. [[Dipol-dipolbindning|dipol-dipolbindning]] finns mellan polära molekyler: plus-sidan på en drar i minus-sidan på en annan.\n3. [[Vätebindning|vätebindning]] är en extra stark dipol-dipolbindning. Den uppstår när väte är bundet till **N, O eller F**.\n\nVatten har vätebindningar. Därför kokar vatten vid 100 °C, fast den liknande molekylen H₂S kokar redan vid ungefär −60 °C.', fig: 'k-vatebindning' },
        { h: 'Löslighet: lika löser lika', body: 'Ett ämne löser sig bäst i ett lösningsmedel som liknar det. Regeln kallas [[lika löser lika]].\n\n- **Polära ämnen och jonföreningar** löser sig i **vatten** (polärt). Exempel: salt och socker.\n- **Opolära ämnen** löser sig i **opolära** lösningsmedel. Exempel: olja löser sig i bensin men inte i vatten.\n\nDet är därför du behöver diskmedel för att få bort fett. Diskmedlets molekyler har en polär och en opolär ände och kan hålla både vatten och fett.' }
      ],
      examples: [
        { q: 'Vilken typ av bindning finns i a) KBr, b) CH₄, c) koppar (Cu)?', a: '1. **KBr:** kalium är en metall och brom en icke-metall → **jonbindning**.\n2. **CH₄:** kol och väte är båda icke-metaller → **kovalent bindning**.\n3. **Cu:** bara metallatomer → **metallbindning**.' },
        { q: 'Vilken formel får jonföreningen mellan aluminium och syre?', a: '1. Aluminium (grupp 13) avger 3 elektroner → **Al³⁺**.\n2. Syre (grupp 16) tar upp 2 elektroner → **O²⁻**.\n3. Laddningarna ska ta ut varandra: 2 · (+3) = +6 och 3 · (−2) = −6.\n\n**Svar:** Al₂O₃.' },
        { q: 'Varför kokar vatten (H₂O) vid 100 °C, medan svavelväte (H₂S) kokar vid ungefär −60 °C, trots att H₂S är tyngre?', a: '1. Kokning bryter krafterna **mellan** molekylerna.\n2. I vatten är väte bundet till syre, och då bildas **vätebindningar** mellan molekylerna.\n3. Svavel har lägre elektronegativitet, så H₂S får inga vätebindningar, bara svagare dipol-dipolbindningar och van der Waals-krafter.\n\n**Svar:** vattnets vätebindningar kräver mycket mer energi för att brytas.' }
      ],
      mistakes: [
        'Att tro att ett salt som NaCl består av molekyler. Det är ett **jongitter**.',
        'Att blanda ihop bindningarna **i** molekylen (starka) med krafterna **mellan** molekylerna (svaga). När vatten kokar går inga H–O-bindningar sönder.',
        'Att tro att CO₂ är polär för att den har polära bindningar. Formen gör att dragen tar ut varandra.',
        'Att tro att vätebindning betyder ”en bindning till en väteatom i molekylen”. Det är en kraft **mellan** molekyler.',
        'Att glömma att laddningarna ska ta ut varandra när man skriver formeln för en jonförening.'
      ],
      summary: [
        'Metall + icke-metall ger jonbindning, icke-metall + icke-metall ger kovalent bindning, metall + metall ger metallbindning.',
        'Jonföreningar bildar jongitter, har hög smältpunkt och leder ström när de är smälta eller lösta.',
        'Kovalent bindning är delade elektronpar. Olika elektronegativitet ger polära bindningar.',
        'Molekylens form avgör om den är polär (vatten) eller opolär (koldioxid).',
        'Krafter mellan molekyler: van der Waals < dipol-dipol < vätebindning. De styr smält- och kokpunkt.',
        'Lika löser lika: polärt i polärt, opolärt i opolärt.'
      ],
      terms: {
        'ädelgasstruktur': 'Att ha ett fullt yttersta elektronskal, som ädelgaserna. Atomer binder ofta till varandra för att få det.',
        'jonbindning': 'Bindning mellan positiva och negativa joner som attraherar varandra. Bildas mellan metaller och icke-metaller.',
        'kovalent bindning': 'Bindning där två atomer delar ett eller flera elektronpar. Bildas mellan icke-metaller.',
        'metallbindning': 'Bindningen i metaller: positiva metalljoner hålls ihop av fria elektroner som rör sig mellan dem.',
        'jon': 'En atom eller atomgrupp som har fått en laddning genom att avge eller ta upp elektroner.',
        'jongitter': 'Ett regelbundet mönster av positiva och negativa joner, som i ett saltkorn.',
        'jonförening': 'Ett ämne som består av joner, till exempel natriumklorid (NaCl). Kallas också salt.',
        'elektronpar': 'Två elektroner som hör ihop. Ett delat elektronpar mellan två atomer är en kovalent bindning.',
        'molekyl': 'En grupp atomer som hålls ihop av kovalenta bindningar, till exempel H₂O.',
        'dubbelbindning': 'När två atomer delar två elektronpar, till exempel i O₂ och CO₂.',
        'elektronformel': 'Ett sätt att rita molekyler där streck är delade elektronpar och prickar är fria elektronpar. Kallas också Lewisstruktur.',
        'elektronegativitet': 'Hur hårt en atom drar i elektronerna i en bindning. Ökar uppåt och åt höger i periodiska systemet.',
        'polär': 'En bindning eller molekyl där elektronerna är ojämnt fördelade, så att ena sidan blir lite positiv och andra lite negativ.',
        'opolär': 'En bindning eller molekyl där laddningen är jämnt fördelad.',
        'dipol': 'En molekyl som har en positiv och en negativ sida, till exempel vatten.',
        'elektronmoln': 'De fria elektronerna i en metall, som rör sig mellan metalljonerna.',
        'intermolekylära krafter': 'Svaga krafter mellan molekyler. De bestämmer smältpunkt, kokpunkt och löslighet.',
        'van der waals-krafter': 'Svaga krafter som finns mellan alla molekyler. De blir starkare ju större molekylerna är.',
        'dipol-dipolbindning': 'Attraktion mellan polära molekyler: plus-sidan på en molekyl drar i minus-sidan på en annan.',
        'vätebindning': 'En stark dipol-dipolbindning mellan molekyler där väte är bundet till N, O eller F, till exempel mellan vattenmolekyler.',
        'lika löser lika': 'Regeln att polära ämnen löser sig i polära lösningsmedel och opolära i opolära.'
      }
    },
    2: {
      minutes: 12,
      why: 'Inom kemin måste man kunna räkna: hur mycket ämne som behövs, hur mycket som bildas och hur stark en lösning är. Allt det bygger på begreppet mol. Det här är kursens viktigaste räknekapitel.',
      sections: [
        { h: 'Varför räknar man i mol?', body: 'Atomer är så små att man aldrig räknar dem en och en. I stället räknar man i ”paket”, ungefär som ägg säljs i dussin (12 st).\n\nKemins paket heter [[mol]]. En mol är alltid lika många partiklar:\n\n**1 mol = 6,022 · 10²³ partiklar**\n\nTalet kallas [[Avogadros konstant]] (N_A). Det spelar ingen roll om partiklarna är atomer, molekyler eller joner: 1 mol är alltid så många.' },
        { h: 'Molmassa', body: '[[Molmassa|molmassa]] (M) är hur mycket **en mol** av ett ämne väger, i gram per mol (g/mol).\n\nMolmassan för ett grundämne läser du av i periodiska systemet: kol har 12,01, alltså väger 1 mol kolatomer 12,01 g.\n\nFör en förening **adderar** du atomernas molmassor:\n\n**M(H₂O) = 2 · 1,008 + 16,00 = 18,02 g/mol**\n\nGlöm inte siffrorna i formeln. CO₂ har två syreatomer: M = 12,01 + 2 · 16,00 = 44,01 g/mol.' },
        { h: 'Substansmängd: n = m/M', body: 'Antalet mol kallas [[substansmängd]] (n). Det viktigaste sambandet i hela kursen:\n\n$$n = \\frac{m}{M}$$\n\n- n = substansmängd (mol)\n- m = massa (g)\n- M = molmassa (g/mol)\n\n**Exempel:** Hur många mol är 36 g vatten? n = 36 / 18,02 ≈ **2,0 mol**.\n\nVill du veta antalet partiklar multiplicerar du med Avogadros konstant: N = n · N_A.', fig: 'k-molbro' },
        { h: 'Koncentration och spädning', body: 'När ett ämne löses i vatten bildas en [[lösning]]. Hur stark den är beskrivs av [[koncentrationen|koncentration]]:\n\n$$c = \\frac{n}{V}$$\n\n- c = koncentration (mol/dm³)\n- V = volym (dm³). **1 dm³ = 1 liter = 1 000 cm³.**\n\nGlöm inte att göra om cm³ till dm³: 250 cm³ = 0,250 dm³.\n\nNär man tillsätter vatten till en lösning kallas det [[spädning]]. Substansmängden är densamma, bara volymen ökar:\n\n$$c_1 V_1 = c_2 V_2$$' },
        { h: 'Reaktionsformler', body: 'En [[reaktionsformel]] visar vad som händer i en reaktion. Det som finns före pilen är [[reaktanter|reaktant]] och det som bildas efter pilen är [[produkter|produkt]].\n\nAtomer kan inte försvinna eller skapas. Därför måste det finnas **lika många atomer av varje slag på båda sidor**. Det kallas att balansera formeln, och man gör det med siffror framför ämnena, [[koefficienter|koefficient]].\n\n**Exempel:** H₂ + O₂ → H₂O stämmer inte (2 O före, 1 O efter).\n1. Sätt 2 framför H₂O: H₂ + O₂ → 2H₂O. Nu är det 2 O på båda sidor, men 4 H efter.\n2. Sätt 2 framför H₂: **2H₂ + O₂ → 2H₂O**. Klart.\n\n**Viktigt:** ändra aldrig de små siffrorna (indexen). Då blir det ett annat ämne.', fig: 'k-balans' },
        { h: 'Stökiometri: räkna på reaktioner', body: '[[Stökiometri]] betyder att räkna på hur mycket som reagerar och bildas. Koefficienterna i formeln ger [[molförhållandet]]: i 2H₂ + O₂ → 2H₂O reagerar 2 mol H₂ med 1 mol O₂ och ger 2 mol H₂O.\n\n**Arbetsgång:**\n\n1. Skriv och balansera reaktionsformeln.\n2. Räkna om det du vet till mol (n = m/M).\n3. Använd molförhållandet för att få mol av det du söker.\n4. Räkna om till massa (m = n · M).\n\nOm en reaktant tar slut först kallas den [[begränsande reaktant]]. Det är den som bestämmer hur mycket som kan bildas. I verkligheten får man ofta mindre än teoretiskt möjligt. Andelen kallas [[utbyte]].', fig: 'k-stok' }
      ],
      examples: [
        { q: 'Hur stor substansmängd är 10,0 g natriumhydroxid, NaOH? (M = 40,0 g/mol)', a: '1. Använd n = m/M.\n2. n = 10,0 / 40,0 = 0,250 mol.\n\n**Svar:** 0,250 mol.' },
        { q: '5,85 g NaCl (M = 58,5 g/mol) löses i vatten till 500 cm³ lösning. Vad blir koncentrationen?', a: '1. n = 5,85 / 58,5 = 0,100 mol.\n2. V = 500 cm³ = 0,500 dm³.\n3. c = n/V = 0,100 / 0,500 = 0,200 mol/dm³.\n\n**Svar:** 0,200 mol/dm³.' },
        { q: 'Hur många gram vatten bildas när 4,0 g vätgas reagerar fullständigt med syrgas? (2H₂ + O₂ → 2H₂O, M(H₂) = 2,016 g/mol, M(H₂O) = 18,02 g/mol)', a: '1. n(H₂) = 4,0 / 2,016 ≈ 1,98 mol.\n2. Molförhållandet H₂ : H₂O = 2 : 2 = 1 : 1, så n(H₂O) = 1,98 mol.\n3. m(H₂O) = 1,98 · 18,02 ≈ 35,7 g.\n\n**Svar:** ungefär 36 g vatten.' }
      ],
      mistakes: [
        'Att glömma att göra om **cm³ till dm³** (dela med 1 000).',
        'Att glömma siffrorna i formeln när man räknar molmassa, till exempel 2 · 16,00 för O₂.',
        'Att ändra de små indexen i stället för koefficienterna när man balanserar.',
        'Att räkna direkt med gram mellan två ämnen. Gå **alltid via mol**.',
        'Att glömma molförhållandet: 1 mol av ett ämne ger inte alltid 1 mol av ett annat.'
      ],
      summary: [
        '1 mol = 6,022 · 10²³ partiklar (Avogadros konstant).',
        'Molmassan M (g/mol) får du ur periodiska systemet. För föreningar adderar du.',
        'n = m/M och c = n/V. Volymen ska vara i dm³.',
        'Vid spädning gäller c₁V₁ = c₂V₂.',
        'Balansera reaktionsformler med koefficienter, aldrig med index.',
        'Stökiometri: massa → mol → molförhållande → mol → massa.'
      ],
      terms: {
        'mol': 'Enheten för substansmängd. 1 mol är 6,022 · 10²³ partiklar.',
        'avogadros konstant': 'Antalet partiklar i en mol: 6,022 · 10²³ per mol. Skrivs N_A.',
        'molmassa': 'Massan av en mol av ett ämne, i g/mol. För grundämnen står den i periodiska systemet.',
        'substansmängd': 'Hur många mol av ett ämne det finns. Skrivs n och räknas ut med n = m/M.',
        'lösning': 'En blandning där ett ämne är jämnt fördelat i ett lösningsmedel, oftast vatten.',
        'koncentration': 'Hur mycket ämne som finns per volym lösning, oftast i mol/dm³. c = n/V.',
        'spädning': 'Att tillsätta mer lösningsmedel så att koncentrationen blir lägre. Substansmängden ändras inte.',
        'reaktionsformel': 'En formel som visar vilka ämnen som reagerar och vilka som bildas, till exempel 2H₂ + O₂ → 2H₂O.',
        'reaktant': 'Ett ämne som finns före reaktionen och som förbrukas. Står till vänster om pilen.',
        'produkt': 'Ett ämne som bildas i reaktionen. Står till höger om pilen.',
        'koefficient': 'Siffran framför ett ämne i en reaktionsformel. Den talar om hur många mol (eller partiklar) som deltar.',
        'stökiometri': 'Att räkna på mängder i kemiska reaktioner med hjälp av reaktionsformeln.',
        'molförhållandet': 'Förhållandet mellan antalet mol av olika ämnen i en reaktion. Det får man från koefficienterna.',
        'begränsande reaktant': 'Den reaktant som tar slut först och därmed bestämmer hur mycket produkt som kan bildas.',
        'utbyte': 'Hur stor del av den teoretiskt möjliga mängden produkt man faktiskt fick, i procent.'
      }
    },
    3: {
      minutes: 11,
      why: 'Syror och baser finns överallt: i magen, i maten, i rengöringsmedel och i sjöar. Här lär du dig vad som gör något surt eller basiskt, hur pH fungerar och hur man räknar på det.',
      sections: [
        { h: 'Vad är syror och baser?', body: 'Citron, ättika och läsk smakar surt: de är **sura**. Tvål, bakpulver och diskmaskinsmedel känns hala: de är **basiska**.\n\nEnligt den vanligaste definitionen (Brønsted) gäller:\n\n- En [[syra]] är en **protongivare**: den ger bort en vätejon H⁺.\n- En [[bas]] är en **protontagare**: den tar emot en H⁺.\n\nEn vätejon H⁺ är bara en proton, eftersom väte bara har en proton och en elektron. Därför heter det ”protongivare”.' },
        { h: 'Protolys', body: 'När en syra ger bort en proton till vatten kallas det [[protolys]]:\n\n$$\\ce{HCl + H2O -> H3O+ + Cl-}$$\n\nVattnet fungerar här som bas och tar emot protonen. Det bildas en [[oxoniumjon]], H₃O⁺. Det är oxoniumjonerna som gör en lösning sur.\n\nBaser fungerar tvärtom. Ammoniak tar en proton från vatten, och då bildas [[hydroxidjoner|hydroxidjon]] OH⁻, som gör lösningen basisk:\n\n$$\\ce{NH3 + H2O <=> NH4+ + OH-}$$', fig: 'k-protolys' },
        { h: 'Starka och svaga syror', body: 'En [[stark syra]] protolyseras **helt**: varenda molekyl ger bort sin proton. Exempel: saltsyra (HCl), salpetersyra (HNO₃) och svavelsyra (H₂SO₄).\n\nEn [[svag syra]] protolyseras bara **delvis**. De flesta molekylerna behåller sin proton. Exempel: ättiksyra (i ättika) och kolsyra (i läsk). Man skriver då en dubbelpil ⇌.\n\nPå samma sätt finns starka baser (natriumhydroxid, NaOH) och svaga baser (ammoniak, NH₃).\n\n**Viktigt:** stark/svag handlar om hur mycket syran protolyseras, inte om hur koncentrerad lösningen är.' },
        { h: 'pH-skalan', body: '[[pH]] är ett mått på hur sur en lösning är. Skalan går ungefär från 0 till 14:\n\n- **pH < 7:** sur\n- **pH = 7:** neutral (rent vatten vid 25 °C)\n- **pH > 7:** basisk\n\nVarje steg på skalan är **tio gånger** skillnad. pH 3 är tio gånger surare än pH 4, och hundra gånger surare än pH 5.\n\npH räknas ut från oxoniumjonkoncentrationen:\n\n$$\\text{pH} = -\\lg[\\ce{H3O+}] \\quad\\text{och}\\quad [\\ce{H3O+}] = 10^{-\\text{pH}}$$\n\nHakparenteserna betyder ”koncentrationen av”, i mol/dm³.', fig: 'k-ph' },
        { h: 'pOH och vattnets jonprodukt', body: 'Även rent vatten innehåller lite H₃O⁺ och OH⁻, eftersom vattenmolekyler kan ge protoner till varandra ([[autoprotolys]]). Vid 25 °C gäller:\n\n$$[\\ce{H3O+}] \\cdot [\\ce{OH-}] = 1{,}0 \\cdot 10^{-14}$$\n\nPå samma sätt som pH finns **pOH** = −lg[OH⁻], och\n\n**pH + pOH = 14** (vid 25 °C).\n\nSå räknar du pH för en bas: räkna först pOH från [OH⁻] och dra sedan bort från 14.' },
        { h: 'Neutralisation och titrering', body: 'När en syra och en bas blandas tar de ut varandra. Det kallas [[neutralisation]]:\n\n$$\\ce{H3O+ + OH- -> 2H2O}$$\n\nSom helhet bildas **salt och vatten**, till exempel HCl + NaOH → NaCl + H₂O.\n\nMed [[titrering]] kan man ta reda på hur koncentrerad en syra är. Man tillsätter en bas med känd koncentration droppe för droppe, tills syran precis är neutraliserad. Den punkten kallas [[ekvivalenspunkt]]. En [[indikator]] byter färg och visar när man är där. Av den förbrukade volymen kan man räkna ut syrans koncentration.', fig: 'k-titrering' }
      ],
      examples: [
        { q: 'Vad är pH i saltsyra med koncentrationen 0,0010 mol/dm³?', a: '1. Saltsyra är en stark syra och protolyseras helt, så [H₃O⁺] = 0,0010 = 10⁻³ mol/dm³.\n2. pH = −lg(10⁻³) = 3.\n\n**Svar:** pH 3.' },
        { q: 'En lösning har pH 4,5. Vad är [H₃O⁺]?', a: '1. [H₃O⁺] = 10⁻ᵖᴴ = 10⁻⁴·⁵.\n2. På räknaren: 10^(−4,5) ≈ 3,2 · 10⁻⁵.\n\n**Svar:** 3,2 · 10⁻⁵ mol/dm³.' },
        { q: '20,0 cm³ saltsyra med c = 0,100 mol/dm³ titreras med natriumhydroxid, c = 0,200 mol/dm³. Hur stor volym NaOH går åt till ekvivalenspunkten?', a: '1. n(HCl) = c · V = 0,100 · 0,0200 = 0,00200 mol.\n2. HCl + NaOH → NaCl + H₂O, molförhållande 1 : 1, så n(NaOH) = 0,00200 mol.\n3. V = n/c = 0,00200 / 0,200 = 0,0100 dm³.\n\n**Svar:** 10,0 cm³.' }
      ],
      mistakes: [
        'Att tro att pH 4 är ”lite surare” än pH 5. Det är **tio gånger** surare.',
        'Att blanda ihop **stark** syra (protolyseras helt) och **koncentrerad** syra (mycket syra per liter).',
        'Att använda pH-formeln direkt på [OH⁻]. Räkna pOH först och sedan pH = 14 − pOH.',
        'Att glömma minustecknet: pH = **−**lg[H₃O⁺].',
        'Att tro att neutralisation alltid ger pH 7. Det gäller när en stark syra och en stark bas neutraliserar varandra.'
      ],
      summary: [
        'Syra = protongivare, bas = protontagare.',
        'Syror ger H₃O⁺ i vatten, baser ger OH⁻.',
        'Starka syror protolyseras helt, svaga bara delvis.',
        'pH = −lg[H₃O⁺]. Under 7 surt, 7 neutralt, över 7 basiskt. Varje steg är tio gånger.',
        'pH + pOH = 14 vid 25 °C.',
        'Syra + bas → salt + vatten. Med titrering bestämmer man en okänd koncentration.'
      ],
      terms: {
        'syra': 'Ett ämne som kan ge bort en proton (H⁺). Kallas protongivare.',
        'bas': 'Ett ämne som kan ta emot en proton (H⁺). Kallas protontagare.',
        'protolys': 'En reaktion där en proton flyttas från en syra till en bas.',
        'oxoniumjon': 'H₃O⁺, en vattenmolekyl som har tagit emot en proton. Gör lösningen sur.',
        'hydroxidjon': 'OH⁻. Gör lösningen basisk.',
        'stark syra': 'En syra som protolyseras helt i vatten, till exempel saltsyra.',
        'svag syra': 'En syra som bara protolyseras delvis i vatten, till exempel ättiksyra.',
        'ph': 'Ett mått på hur sur en lösning är. pH = −lg[H₃O⁺]. Lägre pH betyder surare.',
        'autoprotolys': 'När vattenmolekyler ger protoner till varandra, så att lite H₃O⁺ och OH⁻ alltid finns i vatten.',
        'neutralisation': 'När en syra och en bas reagerar och tar ut varandra. Det bildas salt och vatten.',
        'titrering': 'En metod för att bestämma en okänd koncentration genom att tillsätta en lösning med känd koncentration tills reaktionen är klar.',
        'ekvivalenspunkt': 'Punkten i en titrering där syran och basen precis har neutraliserat varandra.',
        'indikator': 'Ett ämne som byter färg beroende på pH. Används för att se när en titrering är klar.'
      }
    },
    4: {
      minutes: 11,
      why: 'Redoxreaktioner finns i batterier, när metaller rostar, när vi förbränner bränsle och till och med i kroppen när vi andas. Här lär du dig att se vem som ger och vem som tar elektroner.',
      sections: [
        { h: 'Oxidation och reduktion', body: 'I en [[redoxreaktion]] flyttas elektroner från ett ämne till ett annat.\n\n- [[Oxidation|oxidation]] = att **avge** elektroner.\n- [[Reduktion|reduktion]] = att **ta upp** elektroner.\n\nDe sker alltid **samtidigt**: elektronerna som ett ämne avger måste ett annat ta emot.\n\nExempel: Zn + Cu²⁺ → Zn²⁺ + Cu. Zink avger två elektroner (oxideras) och kopparjonen tar upp dem (reduceras).\n\nÄmnet som tar elektronerna kallas [[oxidationsmedel]] (här Cu²⁺). Ämnet som ger elektronerna kallas [[reduktionsmedel]] (här Zn).', fig: 'k-redox' },
        { h: 'Oxidationstal', body: 'För att hålla koll på elektronerna använder man [[oxidationstal]], skrivna med romerska siffror. Regler:\n\n1. Ett **grundämne** har oxidationstal 0 (Zn, O₂, Cu).\n2. En **enkel jon** har sin laddning (Na⁺ = +I, Cl⁻ = −I).\n3. **Syre** är oftast −II och **väte** oftast +I.\n4. **Summan** ska bli 0 i en förening, och lika med laddningen i en sammansatt jon.\n\n**Exempel:** svavel i H₂SO₄. Väte: 2 · (+1) = +2. Syre: 4 · (−2) = −8. Svavel måste vara +6 för att summan ska bli 0. Alltså **+VI**.\n\nÖkar oxidationstalet har ämnet oxiderats. Minskar det har ämnet reducerats.' },
        { h: 'Spänningsserien', body: 'Metaller är olika ivriga att avge elektroner. [[Spänningsserien]] rangordnar dem:\n\nK, Ca, Na, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au\n\n- Till vänster står [[oädla metaller|oädel metall]], som lätt avger elektroner och reagerar mycket.\n- Till höger står [[ädla metaller|ädel metall]], som sällan reagerar. Därför håller guld i tusentals år.\n\n**Regel:** en metall kan ge elektroner till jonerna av en metall som står **till höger** om den. Zink kan alltså reducera kopparjoner, men koppar kan inte reducera zinkjoner.\n\nMetaller som står **före väte** reagerar med syror och bildar vätgas.', fig: 'k-spanning' },
        { h: 'Galvaniska celler: batterier', body: 'Om man låter elektronerna gå genom en ledning i stället för direkt mellan ämnena, får man en elektrisk ström. Det är en [[galvanisk cell]], och det är så ett batteri fungerar.\n\nI Daniellcellen står en zinkbit i zinksulfatlösning och en kopparbit i kopparsulfatlösning:\n\n- Zink **oxideras** vid [[anoden|anod]], som är **minuspol**.\n- Elektronerna går genom ledningen till kopparsidan.\n- Kopparjoner **reduceras** vid [[katoden|katod]], som är **pluspol**.\n- En [[saltbrygga]] låter joner vandra mellan bägarna så att kretsen sluts.\n\nJu längre ifrån varandra metallerna står i spänningsserien, desto högre blir spänningen.', fig: 'k-galvanisk' },
        { h: 'Elektrolys', body: 'Vid [[elektrolys]] gör man tvärtom mot en galvanisk cell: man **tillför** ström för att tvinga fram en redoxreaktion som inte sker av sig själv.\n\nExempel:\n\n- **Förkoppring och förgyllning:** ett tunt metallskikt läggs på ett föremål.\n- **Aluminium** framställs genom elektrolys av smält aluminiumoxid.\n- **Vatten** kan delas upp i vätgas och syrgas.\n\nNär du laddar en mobil sker också en elektrolys i batteriet.' },
        { h: 'Korrosion och rostskydd', body: '[[Korrosion]] är när metaller förstörs av redoxreaktioner med omgivningen. När järn rostar oxideras det av syre och vatten.\n\nSätt att skydda järn:\n\n- **Färg eller olja** som stänger ute syre och vatten.\n- **Förzinkning:** zink är oädlare än järn och oxideras först.\n- **[[Offeranod]]:** en bit zink eller magnesium skruvas fast på till exempel en båt. Den ”offras” och oxideras i stället för järnet.\n- **Rostfritt stål**, som innehåller krom.' }
      ],
      examples: [
        { q: 'Vilket oxidationstal har kväve i ammoniak, NH₃?', a: '1. Väte har +I, och det finns tre: 3 · (+1) = +3.\n2. Summan ska bli 0, så kväve måste vara −3.\n\n**Svar:** −III.' },
        { q: 'En järnspik läggs i en lösning med kopparjoner. Vad händer? Skriv reaktionsformeln.', a: '1. Järn står till vänster om koppar i spänningsserien, så järn kan ge elektroner till kopparjonerna.\n2. Järn oxideras: Fe → Fe²⁺ + 2e⁻. Kopparjoner reduceras: Cu²⁺ + 2e⁻ → Cu.\n3. Totalt: **Fe + Cu²⁺ → Fe²⁺ + Cu.**\n\n**Svar:** Koppar fälls ut på spiken och järnet löses upp som Fe²⁺.' },
        { q: 'I reaktionen 2Mg + O₂ → 2MgO, vad oxideras och vad reduceras?', a: '1. Magnesium går från 0 till +II (i MgO). Oxidationstalet ökar → **magnesium oxideras**.\n2. Syre går från 0 till −II. Oxidationstalet minskar → **syre reduceras**.\n\n**Svar:** Mg oxideras (reduktionsmedel) och O₂ reduceras (oxidationsmedel).' }
      ],
      mistakes: [
        'Att blanda ihop oxidation och reduktion. Oxidation = **avger**, reduktion = **tar upp**.',
        'Att tro att oxidation kan ske utan reduktion. De sker **alltid samtidigt**.',
        'Att glömma att summan av oxidationstalen ska bli jonens laddning i en sammansatt jon.',
        'Att tro att en ädel metall kan ge elektroner till jonerna av en oädel metall. Det går bara åt andra hållet.',
        'Att blanda ihop galvanisk cell (ger ström) och elektrolys (kräver ström).'
      ],
      summary: [
        'Oxidation = avger elektroner, reduktion = tar upp elektroner. De sker samtidigt.',
        'Oxidationstal hjälper dig se vad som oxideras (ökar) och reduceras (minskar).',
        'Spänningsserien: oädla metaller till vänster avger lätt elektroner.',
        'En galvanisk cell (batteri) ger ström från en redoxreaktion. Anoden är minuspol.',
        'Elektrolys använder ström för att tvinga fram en reaktion.',
        'Korrosion är oxidation av metaller. Offeranoder och förzinkning skyddar järn.'
      ],
      terms: {
        'redoxreaktion': 'En reaktion där elektroner flyttas från ett ämne till ett annat. Består av en oxidation och en reduktion.',
        'oxidation': 'När ett ämne avger elektroner. Oxidationstalet ökar.',
        'reduktion': 'När ett ämne tar upp elektroner. Oxidationstalet minskar.',
        'oxidationsmedel': 'Ämnet som tar emot elektroner och därmed oxiderar något annat. Det reduceras själv.',
        'reduktionsmedel': 'Ämnet som ger bort elektroner och därmed reducerar något annat. Det oxideras själv.',
        'oxidationstal': 'Ett tal som visar hur många elektroner en atom har avgett (+) eller tagit upp (−). Skrivs ofta med romerska siffror.',
        'spänningsserien': 'En lista över metaller ordnade efter hur lätt de avger elektroner, från oädla till ädla.',
        'oädel metall': 'En metall som lätt avger elektroner och reagerar mycket, till exempel natrium och zink.',
        'ädel metall': 'En metall som ogärna avger elektroner och sällan reagerar, till exempel guld och silver.',
        'galvanisk cell': 'En anordning där en redoxreaktion ger elektrisk ström, till exempel ett batteri.',
        'anod': 'Elektroden där oxidation sker. I en galvanisk cell är den minuspol.',
        'katod': 'Elektroden där reduktion sker. I en galvanisk cell är den pluspol.',
        'saltbrygga': 'En förbindelse mellan bägarna i en galvanisk cell som låter joner vandra så att kretsen sluts.',
        'elektrolys': 'När man tillför elektrisk ström för att tvinga fram en redoxreaktion.',
        'korrosion': 'När en metall förstörs genom oxidation, till exempel när järn rostar.',
        'offeranod': 'En bit oädlare metall, ofta zink, som oxideras i stället för det järn man vill skydda.'
      }
    },
    5: {
      minutes: 12,
      why: 'Energi styr om reaktioner sker och varför vissa ger värme. Organisk kemi är kemin för kolföreningar: bränslen, plaster, mat och allt levande. Här lär du dig grunderna och hur ämnena namnges.',
      sections: [
        { h: 'Energi i kemiska reaktioner', body: 'När en reaktion sker bryts gamla bindningar och nya bildas:\n\n- Att **bryta** bindningar **kräver** energi.\n- När nya bindningar **bildas frigörs** energi.\n\nOm det frigörs mer än som krävs avges värme. Reaktionen är [[exoterm]]. Exempel: förbränning och en värmepåse.\n\nOm det krävs mer än som frigörs tar reaktionen upp värme. Den är [[endoterm]]. Exempel: fotosyntesen och en kylpåse.\n\nEnergiändringen kallas [[entalpiändring]], ΔH:\n\n- Exoterm: **ΔH < 0** (energi lämnar ämnena)\n- Endoterm: **ΔH > 0**' },
        { h: 'Energidiagram och aktiveringsenergi', body: 'Även exoterma reaktioner behöver ofta en ”knuff” för att starta. En tändsticka brinner inte förrän du stryker den. Den knuffen kallas [[aktiveringsenergi]].\n\nI ett energidiagram syns det som en puckel mellan reaktanterna och produkterna.\n\nEn [[katalysator]] sänker aktiveringsenergin, så att reaktionen går lättare och snabbare. Själv förbrukas den inte. Bilens katalysator och kroppens enzymer är exempel.', fig: 'k-energi' },
        { h: 'Organisk kemi och kolväten', body: '[[Organisk kemi]] handlar om kolföreningar. Kol är speciellt: varje kolatom gör **fyra bindningar** och kan bilda långa kedjor och ringar. Därför finns miljontals olika kolföreningar.\n\nDe enklaste är [[kolväten|kolväte]], som bara består av kol och väte:\n\n| Grupp | Bindning mellan kol | Formel | Exempel |\n|---|---|---|---|\n| [[alkan]] | bara enkelbindningar | CₙH₂ₙ₊₂ | metan CH₄, propan C₃H₈ |\n| [[alken]] | en dubbelbindning | CₙH₂ₙ | eten C₂H₄ |\n| [[alkyn]] | en trippelbindning | CₙH₂ₙ₋₂ | etyn C₂H₂ |\n\nAlkaner kallas [[mättade|mättad]] eftersom de har så många väteatomer som möjligt.', fig: 'k-kolvaten' },
        { h: 'Namngivning', body: 'Namnet berättar hur molekylen ser ut. Första delen visar **antalet kolatomer**:\n\n| Antal C | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| Förled | met | et | prop | but | pent | hex | hept | okt | non | dek |\n\nÄndelsen visar **gruppen**: **-an** (alkan), **-en** (alken), **-yn** (alkyn).\n\nExempel: fem kolatomer med bara enkelbindningar = **pentan**. Fyra kolatomer med en dubbelbindning = **buten**. En siffra kan visa var dubbelbindningen sitter: but-1-en eller but-2-en.\n\nEn [[strukturformel]] visar hur atomerna sitter. En summaformel (som C₄H₁₀) visar bara hur många det är.' },
        { h: 'Funktionella grupper', body: 'När andra atomer än kol och väte sitter på kolkedjan ändras egenskaperna. Grupperna kallas [[funktionella grupper|funktionell grupp]]:\n\n- **Alkoholer** har en **−OH**-grupp och slutar på **-ol**. Exempel: metanol och etanol (alkoholen i öl och vin).\n- **Karboxylsyror** har en **−COOH**-grupp och slutar på **-syra**. Exempel: etansyra, alltså ättiksyra. De är svaga syror.\n- **Estrar** bildas när en alkohol reagerar med en karboxylsyra. Då avges vatten. Många estrar luktar frukt och används som doftämnen.\n\nAlkoholer och karboxylsyror kan bilda vätebindningar och löser sig därför ofta i vatten.', fig: 'k-funktionella' },
        { h: 'Isomerer', body: 'Två ämnen kan ha **samma summaformel** men olika struktur. De kallas [[isomerer|isomer]].\n\nExempel: C₄H₁₀ kan vara en rak kedja, **butan**, eller en grenad kedja, **metylpropan**. De har olika kokpunkt, eftersom formen påverkar hur nära molekylerna kommer varandra.\n\nIsomeri är en anledning till att det finns så många organiska ämnen.' }
      ],
      examples: [
        { q: 'Vad heter alkanen C₆H₁₄, och vilken formel har alkenen med fyra kolatomer?', a: '1. Sex kolatomer = förled **hex**, alkan = **-an** → **hexan** (kolla: 2 · 6 + 2 = 14 väteatomer ✓).\n2. Alken med fyra kol: CₙH₂ₙ med n = 4 → **C₄H₈** (buten).' },
        { q: 'Balansera förbränningen av propan: C₃H₈ + O₂ → CO₂ + H₂O', a: '1. Kol: 3 på vänster sida → **3CO₂**.\n2. Väte: 8 på vänster sida → **4H₂O**.\n3. Syre på höger sida: 3 · 2 + 4 · 1 = 10 atomer → **5O₂**.\n\n**Svar:** C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.' },
        { q: 'En kylpåse blir kall när man knäcker den. Är reaktionen exoterm eller endoterm? Vilket tecken har ΔH?', a: '1. Påsen blir kall, alltså tar reaktionen upp värme från omgivningen (din hand).\n2. Det är en **endoterm** reaktion.\n\n**Svar:** endoterm, ΔH > 0.' }
      ],
      mistakes: [
        'Att blanda ihop exoterm (avger värme, ΔH < 0) och endoterm (tar upp värme, ΔH > 0).',
        'Att tro att exoterma reaktioner inte behöver aktiveringsenergi.',
        'Att glömma att kol alltid gör **fyra** bindningar när man ritar strukturformler.',
        'Att blanda ihop **etan** (alkan), **eten** (alken) och **etanol** (alkohol).',
        'Att tro att isomerer är samma ämne. De har samma formel men olika egenskaper.'
      ],
      summary: [
        'Att bryta bindningar kräver energi, att bilda bindningar frigör energi.',
        'Exoterm: avger värme, ΔH < 0. Endoterm: tar upp värme, ΔH > 0.',
        'Aktiveringsenergi startar reaktionen. En katalysator sänker den.',
        'Kolväten: alkaner (-an), alkener (-en) och alkyner (-yn). Förledet visar antalet kol.',
        'Funktionella grupper: alkohol −OH (-ol), karboxylsyra −COOH (-syra), ester.',
        'Isomerer har samma summaformel men olika struktur.'
      ],
      terms: {
        'exoterm': 'En reaktion som avger energi, oftast som värme. ΔH är negativt.',
        'endoterm': 'En reaktion som tar upp energi. ΔH är positivt.',
        'entalpiändring': 'Energiändringen i en reaktion, ΔH. Negativ för exoterma och positiv för endoterma reaktioner.',
        'aktiveringsenergi': 'Den energi som behövs för att en reaktion ska komma igång.',
        'katalysator': 'Ett ämne som gör att en reaktion går snabbare genom att sänka aktiveringsenergin. Förbrukas inte.',
        'organisk kemi': 'Kemin om kolföreningar, till exempel bränslen, plaster och ämnen i levande organismer.',
        'kolväte': 'Ett ämne som bara består av kol och väte, till exempel metan.',
        'alkan': 'Ett kolväte med bara enkelbindningar. Formel CₙH₂ₙ₊₂. Namnet slutar på -an.',
        'alken': 'Ett kolväte med en dubbelbindning mellan två kolatomer. Formel CₙH₂ₙ. Namnet slutar på -en.',
        'alkyn': 'Ett kolväte med en trippelbindning. Formel CₙH₂ₙ₋₂. Namnet slutar på -yn.',
        'mättad': 'En kolförening med bara enkelbindningar mellan kolatomerna, så att den har så många väteatomer som möjligt.',
        'strukturformel': 'En formel som visar hur atomerna i en molekyl sitter ihop.',
        'funktionell grupp': 'En atomgrupp som ger en organisk molekyl dess egenskaper, till exempel −OH i alkoholer.',
        'isomer': 'Ämnen med samma summaformel men olika struktur och därför olika egenskaper.'
      }
    }
  });
})();
