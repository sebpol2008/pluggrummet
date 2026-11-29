// Pluggrummets egen frågebank. Används när AI-gränsen är nådd, utan internet, eller som snabbquiz.
// Format per fråga: [nivå, fråga, RÄTT svar, fel 1, fel 2, fel 3, förklaring]. Alternativen blandas i appen.
// Ordningen på kapitlen följer kursernas kapitel i appen.
window.QBANK = {
  'Kemi 1': [
    [ // Atomen och periodiska systemet
      ['E', 'Hur många protoner har en kolatom (C)?', '6', '12', '14', '8', 'Atomnumret anger antalet protoner. Kol har atomnummer 6.'],
      ['E', 'Vad skiljer isotoper av samma grundämne åt?', 'Antalet neutroner', 'Antalet protoner', 'Atomnumret', 'Antalet elektroner i en neutral atom', 'Isotoper har samma antal protoner men olika antal neutroner, och därför olika masstal.'],
      ['E', 'Hur många valenselektroner har en natriumatom (Na)?', '1', '11', '2', '8', 'Natrium står i grupp 1. Elektronfördelningen är 2, 8, 1, alltså 1 valenselektron.'],
      ['C', 'Vilken jon bildar svavel (S) oftast?', 'S²⁻', 'S²⁺', 'S⁻', 'S⁶⁺', 'Svavel står i grupp 16 och har 6 valenselektroner. Det tar upp 2 elektroner och får ädelgasstruktur, alltså laddningen 2−.'],
      ['C', 'Klor har isotoperna ³⁵Cl (ca 76 %) och ³⁷Cl (ca 24 %). Vilken genomsnittlig atommassa stämmer bäst?', '35,5 u', '36,0 u', '35,0 u', '37,0 u', 'Viktat medelvärde: 0,76 · 35 + 0,24 · 37 = 26,6 + 8,88 ≈ 35,5 u. Den vanligaste isotopen väger tyngst.'],
      ['C', 'Hur många neutroner har ⁵⁶Fe (järn har atomnummer 26)?', '30', '26', '56', '82', 'Neutroner = masstal − atomnummer = 56 − 26 = 30.'],
      ['A', 'Varför har kalium (K) större atomradie än natrium (Na)?', 'Kalium har ett elektronskal till, så valenselektronen är längre från kärnan', 'Kalium har färre protoner', 'Kalium har fler valenselektroner', 'Kaliums kärna drar starkare i elektronerna', 'Båda står i grupp 1, men kalium ligger en period längre ner och har fyra skal i stället för tre. Det yttre skalet ligger längre ut.'],
      ['A', 'Vilket grundämne har högst elektronegativitet?', 'Fluor (F)', 'Syre (O)', 'Klor (Cl)', 'Natrium (Na)', 'Elektronegativiteten ökar åt höger i en period och uppåt i en grupp. Fluor står längst upp till höger (bortsett från ädelgaserna).']
    ],
    [ // Kemisk bindning
      ['E', 'Vilken typ av bindning finns i natriumklorid (NaCl)?', 'Jonbindning', 'Kovalent bindning', 'Metallbindning', 'Vätebindning', 'Natrium avger en elektron till klor. Na⁺ och Cl⁻ hålls ihop av jonbindning.'],
      ['E', 'Vilken bindning håller ihop atomerna i en vattenmolekyl (H₂O)?', 'Polär kovalent bindning', 'Jonbindning', 'Metallbindning', 'Opolär kovalent bindning', 'Syre och väte delar elektronpar (kovalent), men syre drar mer i elektronerna, så bindningen är polär.'],
      ['E', 'Vad betyder ”lika löser lika”?', 'Polära ämnen löser sig i polära lösningsmedel och opolära i opolära', 'Ämnen löser sig bara i sig själva', 'Alla ämnen löser sig i vatten', 'Metaller löser sig bara i metaller', 'Till exempel löser sig salt (polärt) i vatten (polärt), medan olja (opolärt) inte gör det.'],
      ['C', 'Varför har vatten (H₂O) mycket högre kokpunkt än metan (CH₄)?', 'Vattenmolekylerna bildar vätebindningar till varandra', 'Vatten har jonbindningar', 'Metan har vätebindningar', 'Vatten har mycket större molmassa', 'Molmassorna är nästan lika (18 och 16 g/mol). Skillnaden beror på vätebindningarna mellan vattenmolekylerna, som är starka.'],
      ['C', 'Vilken av molekylerna är opolär?', 'CO₂', 'H₂O', 'NH₃', 'HCl', 'CO₂ är rak (O=C=O). De två polära bindningarna tar ut varandra, så molekylen som helhet är opolär.'],
      ['C', 'Vad är en metallbindning?', 'Positiva metalljoner hålls ihop av fritt rörliga elektroner', 'Elektroner överförs från en metall till en icke-metall', 'Två atomer delar ett elektronpar', 'En bindning mellan väte och syre i olika molekyler', 'De fria elektronerna (”elektronmolnet”) förklarar varför metaller leder ström och värme.'],
      ['A', 'Varför leder en saltlösning ström, men inte fast salt?', 'I lösningen kan jonerna röra sig fritt, i fast salt sitter de fast i ett gitter', 'Fast salt saknar joner', 'Vatten innehåller fria elektroner', 'Saltet bildar metallbindning i vatten', 'Ström kräver laddade partiklar som kan röra sig. När saltet löses frigörs jonerna.'],
      ['A', 'Vilket ämne har högst kokpunkt?', 'NaCl', 'H₂O', 'CH₄', 'HCl', 'NaCl är ett jonföreningsgitter med mycket starka bindningar i alla riktningar. Det kokar vid cirka 1 400 °C.']
    ],
    [ // Substansmängd och stökiometri
      ['E', 'Vad är molmassan för vatten (H₂O)? (H = 1,008 g/mol, O = 16,00 g/mol)', '18,02 g/mol', '17,01 g/mol', '16,00 g/mol', '34,02 g/mol', 'M = 2 · 1,008 + 16,00 = 18,02 g/mol.'],
      ['E', 'Hur stor substansmängd är 36 g vatten? (M = 18 g/mol)', '2,0 mol', '0,50 mol', '18 mol', '648 mol', 'n = m / M = 36 / 18 = 2,0 mol.'],
      ['E', 'Vad blir koncentrationen om 0,50 mol NaCl löses till 2,0 dm³ lösning?', '0,25 mol/dm³', '1,0 mol/dm³', '4,0 mol/dm³', '0,50 mol/dm³', 'c = n / V = 0,50 / 2,0 = 0,25 mol/dm³.'],
      ['C', 'Hur många gram NaOH behövs till 250 cm³ lösning med c = 0,20 mol/dm³? (M = 40,0 g/mol)', '2,0 g', '8,0 g', '0,050 g', '20 g', 'n = c · V = 0,20 · 0,250 = 0,050 mol. m = n · M = 0,050 · 40,0 = 2,0 g. Glöm inte att göra om cm³ till dm³.'],
      ['C', 'I reaktionen 2H₂ + O₂ → 2H₂O, hur många mol O₂ behövs till 6 mol H₂?', '3 mol', '6 mol', '12 mol', '2 mol', 'Molförhållandet H₂ : O₂ är 2 : 1. Alltså 6 / 2 = 3 mol O₂.'],
      ['C', 'Du späder 50 cm³ lösning med c = 2,0 mol/dm³ till 500 cm³. Vad blir koncentrationen?', '0,20 mol/dm³', '0,020 mol/dm³', '20 mol/dm³', '1,0 mol/dm³', 'c₁V₁ = c₂V₂ ger c₂ = 2,0 · 50 / 500 = 0,20 mol/dm³. Volymen blev 10 gånger större, så koncentrationen blir 10 gånger mindre.'],
      ['A', '5,0 g magnesium (M = 24,3 g/mol) reagerar med överskott av saltsyra: Mg + 2HCl → MgCl₂ + H₂. Hur stor massa vätgas bildas? (M(H₂) = 2,016 g/mol)', '0,41 g', '0,21 g', '0,83 g', '10 g', 'n(Mg) = 5,0 / 24,3 = 0,206 mol. Förhållandet Mg : H₂ är 1 : 1, så n(H₂) = 0,206 mol. m = 0,206 · 2,016 ≈ 0,41 g.'],
      ['A', '2,0 mol H₂ och 2,0 mol O₂ reagerar: 2H₂ + O₂ → 2H₂O. Vilken reaktant tar slut först och hur mycket vatten bildas?', 'H₂ tar slut, 2,0 mol vatten', 'O₂ tar slut, 4,0 mol vatten', 'H₂ tar slut, 4,0 mol vatten', 'O₂ tar slut, 2,0 mol vatten', '2,0 mol H₂ behöver bara 1,0 mol O₂, så H₂ är begränsande. 2 mol H₂ ger 2 mol H₂O.']
    ],
    [ // Syror och baser
      ['E', 'Vad är en syra enligt Brønsted?', 'En protongivare', 'En protontagare', 'En elektrongivare', 'Ett ämne med pH över 7', 'En syra avger vätejoner (protoner, H⁺). En bas tar upp dem.'],
      ['E', 'Vilket pH har en neutral lösning vid 25 °C?', '7', '0', '14', '1', 'Vid 25 °C är [H₃O⁺] = [OH⁻] = 10⁻⁷ mol/dm³ i en neutral lösning, alltså pH 7.'],
      ['E', 'Vilken jon gör en lösning sur?', 'H₃O⁺ (oxoniumjon)', 'OH⁻', 'Na⁺', 'Cl⁻', 'Ju högre koncentration av oxoniumjoner, desto surare lösning och lägre pH.'],
      ['C', 'Vad är pH i saltsyra med [H₃O⁺] = 0,010 mol/dm³?', '2', '1', '0,01', '12', 'pH = −lg(0,010) = −lg(10⁻²) = 2.'],
      ['C', 'En lösning har pH 3. Vad är [H₃O⁺]?', '1,0 · 10⁻³ mol/dm³', '3 mol/dm³', '1,0 · 10⁻¹¹ mol/dm³', '0,3 mol/dm³', '[H₃O⁺] = 10⁻ᵖᴴ = 10⁻³ mol/dm³.'],
      ['C', 'Vad bildas när HCl neutraliseras med NaOH?', 'NaCl och H₂O', 'Na och Cl₂', 'H₂ och NaO', 'NaH och ClOH', 'Syra + bas → salt + vatten: HCl + NaOH → NaCl + H₂O.'],
      ['A', 'En NaOH-lösning har c = 0,0010 mol/dm³. Vad är pH vid 25 °C?', '11', '3', '10', '13', '[OH⁻] = 10⁻³ ger pOH = 3. pH = 14 − 3 = 11.'],
      ['A', 'Varför har ättiksyra (0,1 mol/dm³) högre pH än saltsyra (0,1 mol/dm³)?', 'Ättiksyra är en svag syra som bara protolyseras delvis', 'Ättiksyra är en bas', 'Saltsyra innehåller mer vatten', 'Ättiksyra avger två protoner per molekyl', 'Saltsyra är stark och protolyseras helt. Ättiksyra protolyseras bara till en liten del, så det blir färre oxoniumjoner och högre pH.']
    ],
    [ // Redox och elektrokemi
      ['E', 'Vad är oxidation?', 'Att avge elektroner', 'Att ta upp elektroner', 'Att ta upp protoner', 'Att avge neutroner', 'Minnesregel: oxidation = avger elektroner, reduktion = tar upp elektroner.'],
      ['E', 'I reaktionen Zn + Cu²⁺ → Zn²⁺ + Cu, vad oxideras?', 'Zink (Zn)', 'Kopparjonerna (Cu²⁺)', 'Koppar (Cu)', 'Ingenting', 'Zink går från laddning 0 till 2+, alltså avger zink två elektroner och oxideras.'],
      ['E', 'Vilket oxidationstal har syre i de flesta föreningar?', '−II', '+II', '0', '−I', 'Syre tar normalt upp två elektroner och får oxidationstalet −II (undantag är t.ex. peroxider).'],
      ['C', 'Vilket oxidationstal har svavel i H₂SO₄?', '+VI', '+IV', '−II', '+II', 'H: 2 · (+I) = +2. O: 4 · (−II) = −8. Summan ska bli 0, så S = +6.'],
      ['C', 'En järnspik läggs i kopparsulfatlösning. Vad händer?', 'Koppar fälls ut på spiken eftersom järn är en mer oädel metall', 'Ingenting, eftersom järn är ädlare än koppar', 'Järn fälls ut ur lösningen', 'Spiken bildar kopparjoner', 'Järn står före koppar i spänningsserien. Järn oxideras (Fe → Fe²⁺) och kopparjonerna reduceras till koppar.'],
      ['C', 'Vad är skillnaden mellan en galvanisk cell och elektrolys?', 'Galvanisk cell ger ström från en spontan reaktion, elektrolys driver en reaktion med hjälp av ström', 'Elektrolys ger ström, galvanisk cell använder ström', 'Det är samma sak', 'Elektrolys fungerar bara med ädla metaller', 'Ett batteri är en galvanisk cell. Vid elektrolys, till exempel förkoppring, tillför man ström för att tvinga fram reaktionen.'],
      ['A', 'Vilken metall skyddar bäst järn mot rost om den används som offeranod?', 'Zink', 'Koppar', 'Silver', 'Guld', 'En offeranod måste vara oädlare än järn, så att den oxideras i stället för järnet. Zink är oädlare än järn.'],
      ['A', 'Vilken balanserad formel är rätt: Al + Cu²⁺ → Al³⁺ + Cu?', '2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu', 'Al + Cu²⁺ → Al³⁺ + Cu', '3Al + 2Cu²⁺ → 3Al³⁺ + 2Cu', '2Al + Cu²⁺ → 2Al³⁺ + Cu', 'Elektronerna måste gå jämnt ut: 2 Al avger 6 elektroner och 3 Cu²⁺ tar upp 6. Laddningen blir +6 på båda sidor.']
    ],
    [ // Energi och organisk kemi
      ['E', 'Vad kännetecknar en exoterm reaktion?', 'Den avger energi och ΔH < 0', 'Den tar upp energi och ΔH > 0', 'Den sker bara vid hög temperatur', 'Den bildar alltid vatten', 'Exoterm = energi går ut till omgivningen, som vid förbränning. Då blir ΔH negativt.'],
      ['E', 'Vilken summaformel har propan?', 'C₃H₈', 'C₃H₆', 'C₂H₆', 'C₄H₁₀', 'Alkaner har formeln CₙH₂ₙ₊₂. Med n = 3 blir det C₃H₈.'],
      ['E', 'Vilken funktionell grupp har en alkohol?', '−OH', '−COOH', '−NH₂', '−CHO', 'Alkoholer har en hydroxigrupp (−OH) och namnet slutar på -ol, som i etanol.'],
      ['C', 'Vad heter alkenen med två kolatomer?', 'Eten', 'Etan', 'Etyn', 'Etanol', 'Alkener har en dubbelbindning och ändelsen -en. Två kol ger prefixet et-, alltså eten (C₂H₄).'],
      ['C', 'Vad bildas när en karboxylsyra reagerar med en alkohol?', 'En ester och vatten', 'En alkan och syre', 'En eter och väte', 'En aldehyd och koldioxid', 'Det kallas förestring. Estrar luktar ofta fruktigt.'],
      ['C', 'Vad är isomerer?', 'Ämnen med samma summaformel men olika struktur', 'Ämnen med samma struktur men olika summaformel', 'Atomer med olika antal neutroner', 'Molekyler som bara består av kol', 'Exempel: butan och metylpropan har båda formeln C₄H₁₀ men olika struktur.'],
      ['A', 'Butan (C₄H₁₀) förbränns fullständigt. Vilken formel är rätt balanserad?', '2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O', 'C₄H₁₀ + 6O₂ → 4CO₂ + 5H₂O', 'C₄H₁₀ + 13O₂ → 4CO₂ + 10H₂O', '2C₄H₁₀ + 9O₂ → 8CO₂ + 10H₂O', 'Kolla varje atomslag: C 8 = 8, H 20 = 20, O 26 = 16 + 10. Bara det första alternativet stämmer.'],
      ['A', 'Varför har etanol högre kokpunkt än propan, trots nästan samma molmassa?', 'Etanol bildar vätebindningar mellan molekylerna', 'Propan har jonbindningar', 'Etanol har fler kolatomer', 'Propan bildar vätebindningar', 'Etanol har en −OH-grupp som ger vätebindningar. Propan har bara svaga van der Waals-krafter.']
    ]
  ],
  'Fysik 2': [
    [ // Kaströrelse och cirkelrörelse
      ['E', 'En boll kastas horisontellt. Vad gäller för den horisontella hastigheten (utan luftmotstånd)?', 'Den är konstant', 'Den ökar', 'Den minskar till noll', 'Den är lika med g', 'Ingen kraft verkar i x-led (bara tyngdkraften nedåt), så farten i x-led ändras inte.'],
      ['E', 'Vilken riktning har centripetalkraften vid likformig cirkelrörelse?', 'In mot cirkelns mitt', 'Ut från mitten', 'Längs rörelseriktningen', 'Alltid rakt nedåt', 'Centripetal betyder ”mot mitten”. Kraften ändrar riktningen på hastigheten, inte farten.'],
      ['E', 'En bil kör i 20 m/s i en kurva med radien 50 m. Hur stor är centripetalaccelerationen?', '8,0 m/s²', '0,40 m/s²', '2,5 m/s²', '1 000 m/s²', 'a = v² / r = 400 / 50 = 8,0 m/s².'],
      ['C', 'En sten kastas horisontellt från 20 m höjd. Hur lång tid tar det innan den når marken?', '2,0 s', '4,1 s', '1,0 s', '0,49 s', 'I y-led: h = gt²/2 ger t = √(2h/g) = √(40/9,82) ≈ 2,0 s. Den horisontella farten påverkar inte falltiden.'],
      ['C', 'En boll kastas med 15 m/s i 30° vinkel. Hur stor är den vertikala starthastigheten?', '7,5 m/s', '13 m/s', '15 m/s', '4,3 m/s', 'v_y = v₀ · sin 30° = 15 · 0,5 = 7,5 m/s.'],
      ['C', 'En kropp på 0,50 kg rör sig i en cirkel med radien 0,80 m och farten 4,0 m/s. Hur stor är centripetalkraften?', '10 N', '2,5 N', '20 N', '1,6 N', 'F = mv² / r = 0,50 · 16 / 0,80 = 10 N.'],
      ['A', 'En boll kastas från marken med 20 m/s i 45° vinkel. Hur långt når den på plan mark (utan luftmotstånd)?', '41 m', '20 m', '81 m', '29 m', 'Räckvidden blir v₀² · sin(2α) / g = 400 · 1 / 9,82 ≈ 41 m. Man kan också räkna ut flygtiden i y-led och multiplicera med farten i x-led.'],
      ['A', 'En bil kör över ett backkrön med krökningsradien 40 m. Vid vilken fart blir bilen tyngdlös på krönet?', '20 m/s', '6,3 m/s', '40 m/s', '393 m/s', 'Tyngdlös när tyngdkraften ensam räcker som centripetalkraft: mg = mv²/r, så v = √(gr) = √(9,82 · 40) ≈ 20 m/s.']
    ],
    [ // Gravitation
      ['E', 'Hur ändras gravitationskraften mellan två kroppar om avståndet fördubblas?', 'Den blir en fjärdedel', 'Den halveras', 'Den fördubblas', 'Den blir oförändrad', 'F är proportionell mot 1/r². Dubbla avståndet ger 1/2² = 1/4 av kraften.'],
      ['E', 'Vad håller månen kvar i sin bana runt jorden?', 'Gravitationskraften från jorden', 'Jordens magnetfält', 'Solens ljustryck', 'Luftmotståndet', 'Jordens gravitation fungerar som centripetalkraft och böjer hela tiden av månens bana.'],
      ['E', 'Vad säger Keplers tredje lag?', 'T²/r³ är lika för alla planeter runt samma stjärna', 'Planeterna rör sig i perfekta cirklar', 'Alla planeter har samma omloppstid', 'Planeterna står stilla ibland', 'Planeter längre ut har längre omloppstid, och sambandet är att T²/r³ är konstant.'],
      ['C', 'En planet har samma radie som jorden men dubbelt så stor massa. Hur stor är g där?', '19,6 N/kg', '4,9 N/kg', '9,82 N/kg', '39 N/kg', 'g = GM/r². Dubbla massan och samma radie ger dubbla g: 2 · 9,82 ≈ 19,6 N/kg.'],
      ['C', 'Hur stor gravitationskraft verkar mellan två kroppar på 1 000 kg vardera på 1,0 m avstånd?', '6,7 · 10⁻⁵ N', '6,7 · 10⁻⁸ N', '6,7 · 10⁻¹¹ N', '1 000 N', 'F = G · m₁m₂ / r² = 6,67 · 10⁻¹¹ · 10⁶ / 1 ≈ 6,7 · 10⁻⁵ N. Gravitationen är mycket svag mellan vardagliga föremål.'],
      ['C', 'En satellit flyttas till en större banradie. Hur ändras dess banfart?', 'Den minskar', 'Den ökar', 'Den är oförändrad', 'Den blir noll', 'v = √(GM/r). Större r ger mindre fart.'],
      ['A', 'Vilken banfart har en satellit 400 km över jordytan? (M = 5,97 · 10²⁴ kg, R = 6,37 · 10⁶ m)', '7,7 km/s', '11,2 km/s', '3,1 km/s', '30 km/s', 'r = 6,37 · 10⁶ + 0,40 · 10⁶ = 6,77 · 10⁶ m. v = √(GM/r) = √(6,67 · 10⁻¹¹ · 5,97 · 10²⁴ / 6,77 · 10⁶) ≈ 7 700 m/s.'],
      ['A', 'På vilken höjd över jordytan är g hälften så stor som vid ytan? (R = 6 370 km)', 'Ca 2 600 km', 'Ca 6 400 km', 'Ca 3 200 km', 'Ca 1 300 km', 'g ∝ 1/r². Halva g kräver r = R · √2 ≈ 9 010 km. Höjden är r − R ≈ 2 640 km.']
    ],
    [ // Svängningar och vågor
      ['E', 'En våg har frekvensen 200 Hz och våglängden 1,7 m. Hur stor är vågens fart?', '340 m/s', '118 m/s', '0,0085 m/s', '202 m/s', 'v = f · λ = 200 · 1,7 = 340 m/s.'],
      ['E', 'Vilken periodtid har en svängning med frekvensen 50 Hz?', '0,020 s', '50 s', '0,50 s', '2,0 s', 'T = 1 / f = 1 / 50 = 0,020 s.'],
      ['E', 'Vad händer med periodtiden för en pendel om den görs längre?', 'Den ökar', 'Den minskar', 'Den är oförändrad', 'Den blir noll', 'T = 2π√(l/g). Längre l ger längre periodtid.'],
      ['C', 'En massa på 0,40 kg hänger i en fjäder med k = 40 N/m. Vilken periodtid får svängningen?', '0,63 s', '6,3 s', '0,063 s', '0,10 s', 'T = 2π√(m/k) = 2π√(0,40/40) = 2π · 0,10 ≈ 0,63 s.'],
      ['C', 'Vad är interferens?', 'När två vågor möts och förstärker eller försvagar varandra', 'När en våg studsar mot en vägg', 'När en våg byter medium och ändrar riktning', 'När ljud försvinner i vakuum', 'Möts två vågtoppar förstärks vågen (konstruktiv interferens). Möts en topp och en dal försvagas den (destruktiv).'],
      ['C', 'En sträng är 0,60 m lång. Vilken våglängd har grundtonen?', '1,2 m', '0,60 m', '0,30 m', '2,4 m', 'Grundtonen har en halv våglängd på strängen: L = λ/2, så λ = 2 · 0,60 = 1,2 m.'],
      ['A', 'Ljudintensiteten blir 100 gånger större. Hur mycket ökar ljudnivån?', '20 dB', '100 dB', '10 dB', '2 dB', 'ΔL = 10 · lg(100) = 10 · 2 = 20 dB. Varje tiodubbling ger +10 dB.'],
      ['A', 'En ambulans med siren närmar sig dig. Vad hör du?', 'En högre frekvens än när den står still', 'En lägre frekvens', 'Samma frekvens men högre volym', 'Ingen skillnad', 'Dopplereffekten: när källan närmar sig pressas vågorna ihop, våglängden blir kortare och frekvensen högre.']
    ],
    [ // Elektriska och magnetiska fält
      ['E', 'Vilken enhet har elektrisk fältstyrka?', 'N/C (eller V/m)', 'Coulomb', 'Tesla', 'Ampere', 'E = F/Q ger N/C. Det är samma sak som V/m.'],
      ['E', 'Två positiva laddningar placeras nära varandra. Vad händer?', 'De stöter bort varandra', 'De dras till varandra', 'Ingenting', 'De tar ut varandra och försvinner', 'Lika laddningar repellerar, olika laddningar attraherar.'],
      ['E', 'En transformator har 100 varv på primärsidan och 1 000 på sekundärsidan. Primärspänningen är 23 V. Vad blir sekundärspänningen?', '230 V', '2,3 V', '23 V', '2 300 V', 'U₂ = U₁ · N₂/N₁ = 23 · 1 000/100 = 230 V.'],
      ['C', 'Mellan två plattor med avståndet 2,0 cm är spänningen 100 V. Hur stor är fältstyrkan?', '5,0 kV/m', '50 V/m', '2,0 kV/m', '200 V/m', 'E = U/d = 100 / 0,020 = 5 000 V/m. Gör om cm till m.'],
      ['C', 'En ledare med strömmen 3,0 A och längden 0,50 m ligger vinkelrätt mot ett magnetfält på 0,20 T. Hur stor kraft verkar på den?', '0,30 N', '3,0 N', '0,030 N', '1,2 N', 'F = BIl = 0,20 · 3,0 · 0,50 = 0,30 N.'],
      ['C', 'När induceras en spänning i en spole?', 'När det magnetiska flödet genom spolen ändras', 'När magnetfältet är konstant och starkt', 'Bara när spolen är gjord av järn', 'När strömmen i spolen är noll', 'Faradays induktionslag: e = −N · ΔΦ/Δt. Utan ändring av flödet blir det ingen inducerad spänning.'],
      ['A', 'En elektron (1,6 · 10⁻¹⁹ C) rör sig med 2,0 · 10⁶ m/s vinkelrätt mot ett magnetfält på 0,10 T. Hur stor kraft verkar?', '3,2 · 10⁻¹⁴ N', '3,2 · 10⁻¹² N', '1,6 · 10⁻¹⁴ N', '3,2 · 10⁻¹⁹ N', 'F = QvB = 1,6 · 10⁻¹⁹ · 2,0 · 10⁶ · 0,10 = 3,2 · 10⁻¹⁴ N.'],
      ['A', 'Två laddningar på 2,0 µC vardera är 0,30 m ifrån varandra. Hur stor är kraften mellan dem? (k = 8,99 · 10⁹ Nm²/C²)', '0,40 N', '0,12 N', '40 N', '4,0 · 10⁻³ N', 'F = kQ₁Q₂/r² = 8,99 · 10⁹ · (2,0 · 10⁻⁶)² / 0,30² ≈ 0,40 N. Kom ihåg att µ betyder 10⁻⁶.']
    ],
    [ // Ljus och kvantfysik
      ['E', 'Vad är en foton?', 'Ett energipaket av elektromagnetisk strålning', 'En liten partikel i atomkärnan', 'En negativt laddad partikel', 'En ljudvåg', 'Ljus består av fotoner, och varje foton har energin E = hf.'],
      ['E', 'Vilken färg på ljus har högst energi per foton?', 'Violett', 'Rött', 'Gult', 'Grönt', 'Violett har kortast våglängd och högst frekvens. E = hf ger då högst energi.'],
      ['E', 'Vad visar den fotoelektriska effekten?', 'Att ljus beter sig som partiklar (fotoner)', 'Att ljus bara är en våg', 'Att elektroner saknar massa', 'Att ljus inte kan påverka metaller', 'Elektroner frigörs bara om varje foton har tillräckligt hög energi, oavsett hur starkt ljuset är. Det förklaras med fotoner.'],
      ['C', 'Vilken energi har en foton med våglängden 500 nm? (h = 6,63 · 10⁻³⁴ Js, c = 3,00 · 10⁸ m/s)', '4,0 · 10⁻¹⁹ J', '4,0 · 10⁻¹⁰ J', '1,3 · 10⁻⁴⁰ J', '6,0 · 10¹⁴ J', 'E = hc/λ = 6,63 · 10⁻³⁴ · 3,00 · 10⁸ / (500 · 10⁻⁹) ≈ 4,0 · 10⁻¹⁹ J.'],
      ['C', 'Ett gitter har d = 2,0 µm. Ljus med λ = 600 nm ger första ordningens maximum vid vilken vinkel?', 'Ca 17°', '30°', '0,3°', '73°', 'd · sin θ = kλ ger sin θ = 600 · 10⁻⁹ / 2,0 · 10⁻⁶ = 0,30, alltså θ ≈ 17°.'],
      ['C', 'En elektron i en väteatom går från n = 3 till n = 2. Vad händer?', 'En foton sänds ut', 'En foton absorberas', 'Atomen joniseras', 'Ingenting, energin är densamma', 'Elektronen hamnar på en lägre energinivå. Energiskillnaden sänds ut som en foton (rött ljus i det här fallet).'],
      ['A', 'Utträdesarbetet för en metall är 2,3 eV. Fotoner med energin 3,1 eV träffar metallen. Hur stor är elektronernas största rörelseenergi?', '0,8 eV', '5,4 eV', '2,3 eV', 'Inga elektroner frigörs', 'hf = W + Eₖ ger Eₖ = 3,1 − 2,3 = 0,8 eV.'],
      ['A', 'Vilken energi har fotonen när väteatomen går från n = 2 till n = 1? (Eₙ = −13,6/n² eV)', '10,2 eV', '3,4 eV', '13,6 eV', '6,8 eV', 'E₂ = −3,4 eV och E₁ = −13,6 eV. Skillnaden är 13,6 − 3,4 = 10,2 eV.']
    ],
    [ // Astrofysik och universum
      ['E', 'Vad säger Hubbles lag?', 'Galaxer avlägsnar sig snabbare ju längre bort de är', 'Alla galaxer rör sig mot oss', 'Universum krymper', 'Ljuset går fortare långt bort', 'v = H₀ · d. Det tyder på att universum expanderar.'],
      ['E', 'Vad är den kosmiska bakgrundsstrålningen?', 'Kvarvarande strålning från universums tidiga skede', 'Strålning från solen', 'Radiovågor från jorden', 'Ljus från närmaste stjärna', 'Den sändes ut när universum hade svalnat så mycket att ljus kunde färdas fritt, och har sedan sträckts ut till mikrovågor.'],
      ['E', 'Vilken färg har de hetaste stjärnorna?', 'Blåvit', 'Röd', 'Gul', 'Orange', 'Ju hetare en stjärna är, desto kortare våglängd har dess strålningsmaximum (Wiens lag).'],
      ['C', 'En stjärna strålar mest vid 500 nm. Vilken yttemperatur har den ungefär? (λmax · T = 2,9 · 10⁻³ m·K)', 'Ca 5 800 K', 'Ca 580 K', 'Ca 58 000 K', 'Ca 1 450 K', 'T = 2,9 · 10⁻³ / 500 · 10⁻⁹ ≈ 5 800 K, ungefär som solen.'],
      ['C', 'Vad är rödförskjutning?', 'Att ljuset från en galax som rör sig bort får längre våglängd', 'Att stjärnor blir röda när de dör', 'Att ljus böjs runt planeter', 'Att himlen blir röd vid solnedgång', 'Ljuset ”sträcks ut” mot det röda hållet. Ju större rödförskjutning, desto snabbare avlägsnar sig galaxen.'],
      ['C', 'Vad består protoner och neutroner av enligt standardmodellen?', 'Kvarkar', 'Elektroner', 'Fotoner', 'Neutriner', 'En proton är två uppkvarkar och en nedkvark. En neutron är en uppkvark och två nedkvarkar.'],
      ['A', 'En galax rör sig bort med 7 000 km/s. Hur långt bort är den om H₀ = 70 (km/s)/Mpc?', '100 Mpc', '10 Mpc', '1 000 Mpc', '490 000 Mpc', 'd = v / H₀ = 7 000 / 70 = 100 Mpc.'],
      ['A', 'Varför stöder bakgrundsstrålningen big bang-teorin?', 'Den är nästan lika stark åt alla håll och passar med ett universum som en gång var mycket hett och tätt', 'Den kommer från en enda punkt i rymden', 'Den visar att universum är statiskt', 'Den kommer från solens kärna', 'Teorin förutsade en jämn rest-strålning från ett hett tidigt universum. Den upptäcktes 1965 och har rätt temperatur (ca 2,7 K).']
    ]
  ],
  'Matte 3c': [
    [ // Algebra och polynom
      ['E', 'Förenkla (x + 3)².', 'x² + 6x + 9', 'x² + 9', 'x² + 3x + 9', 'x² + 6x + 6', 'Kvadreringsregeln: (a + b)² = a² + 2ab + b². Här blir 2ab = 2 · x · 3 = 6x.'],
      ['E', 'Lös ekvationen x(x − 4) = 0.', 'x = 0 eller x = 4', 'x = 4', 'x = 0 eller x = −4', 'x = 2', 'Nollproduktmetoden: en produkt är noll om någon faktor är noll. x = 0 eller x − 4 = 0.'],
      ['E', 'Faktorisera x² − 25.', '(x + 5)(x − 5)', '(x − 5)²', '(x + 25)(x − 1)', 'x(x − 25)', 'Konjugatregeln baklänges: a² − b² = (a + b)(a − b), med b = 5.'],
      ['C', 'Lös x² − 6x + 8 = 0.', 'x = 2 eller x = 4', 'x = −2 eller x = −4', 'x = 1 eller x = 8', 'x = −2 eller x = 4', 'pq-formeln med p = −6, q = 8: x = 3 ± √(9 − 8) = 3 ± 1.'],
      ['C', 'Förenkla (x² − 9)/(x + 3).', 'x − 3', 'x + 3', 'x − 9', '(x − 3)/3', 'Faktorisera täljaren: (x + 3)(x − 3). Förkorta bort (x + 3).'],
      ['C', 'Vad blir p(2) om p(x) = x³ − 3x + 1?', '3', '−1', '5', '9', 'p(2) = 8 − 6 + 1 = 3.'],
      ['A', 'Lös ekvationen x³ − 4x = 0.', 'x = 0, x = 2 eller x = −2', 'x = 2 eller x = −2', 'x = 0 eller x = 4', 'x = 4', 'Bryt ut x: x(x² − 4) = x(x + 2)(x − 2) = 0. Glöm inte lösningen x = 0.'],
      ['A', 'För vilka x är uttrycket (x + 1)/(x² − 4) inte definierat?', 'x = 2 och x = −2', 'x = −1', 'x = 4', 'Bara x = 2', 'Nämnaren får inte vara noll: x² − 4 = 0 ger x = ±2.']
    ],
    [ // Gränsvärden och derivatans definition
      ['E', 'Vad är ändringskvoten för f(x) = x² mellan x = 1 och x = 3?', '4', '8', '2', '6', '(f(3) − f(1)) / (3 − 1) = (9 − 1) / 2 = 4.'],
      ['E', 'Vad beskriver derivatan f′(a) grafiskt?', 'Lutningen på tangenten i punkten där x = a', 'Arean under grafen', 'Funktionens värde i a', 'Var grafen skär y-axeln', 'Derivatan är förändringshastigheten, alltså tangentens lutning i punkten.'],
      ['E', 'Bestäm gränsvärdet av 3x + 1 när x går mot 2.', '7', '6', '3', 'Det finns inget gränsvärde', 'Funktionen är kontinuerlig, så man kan sätta in x = 2: 3 · 2 + 1 = 7.'],
      ['C', 'Bestäm gränsvärdet av ((2 + h)² − 4)/h när h går mot 0.', '4', '0', '2', 'Det finns inget gränsvärde', '((2 + h)² − 4)/h = (4h + h²)/h = 4 + h, som går mot 4.'],
      ['C', 'Bestäm gränsvärdet av (x² − 9)/(x − 3) när x går mot 3.', '6', '0', '3', 'Det finns inget gränsvärde', 'Faktorisera: (x + 3)(x − 3)/(x − 3) = x + 3, som går mot 6.'],
      ['C', 'Uppskatta f′(1) för f(x) = x³ med symmetrisk ändringskvot och h = 0,1.', '3,01', '3,31', '2,71', '0,60', '(1,1³ − 0,9³) / 0,2 = (1,331 − 0,729) / 0,2 = 3,01. Det exakta värdet är 3.'],
      ['A', 'Vad blir f′(x) för f(x) = x² om man använder derivatans definition?', '2x, eftersom ((x + h)² − x²)/h = 2x + h som går mot 2x', 'x', '2x + h', 'x²', '(x + h)² − x² = 2xh + h². Dela med h: 2x + h. När h går mot 0 blir det 2x.'],
      ['A', 'Bestäm gränsvärdet av (2x + 1)/(x − 3) när x går mot oändligheten.', '2', '0', '−1/3', 'Oändligheten', 'Dela täljare och nämnare med x: (2 + 1/x)/(1 − 3/x), som går mot 2/1 = 2.']
    ],
    [ // Deriveringsregler
      ['E', 'Derivera f(x) = 5x³.', '15x²', '5x²', '15x³', '3x²', 'D(xⁿ) = nxⁿ⁻¹. 5 · 3x² = 15x².'],
      ['E', 'Derivera f(x) = 4x − 7.', '4', '−7', '4x', '−3', 'Derivatan av 4x är 4, och derivatan av en konstant (−7) är 0.'],
      ['E', 'Derivera f(x) = e²ˣ.', '2e²ˣ', 'e²ˣ', '2xe²ˣ', 'e²', 'D(eᵏˣ) = keᵏˣ med k = 2.'],
      ['C', 'Derivera f(x) = 3/x.', '−3/x²', '3/x²', '−3/x', '3', 'Skriv 3/x = 3x⁻¹. Derivatan blir −3x⁻² = −3/x².'],
      ['C', 'Derivera f(x) = 2ˣ.', '2ˣ · ln 2', 'x · 2ˣ⁻¹', '2ˣ', '2ˣ / ln 2', 'D(aˣ) = aˣ · ln a. Potensregeln gäller inte här, eftersom x står i exponenten.'],
      ['C', 'Bestäm tangentens lutning till y = x² + 3x där x = 1.', '5', '4', '2', '3', 'y′ = 2x + 3. Sätt in x = 1: 2 + 3 = 5.'],
      ['A', 'Bestäm tangentens ekvation till y = x² i punkten (3, 9).', 'y = 6x − 9', 'y = 6x + 9', 'y = 3x', 'y = 9x − 18', 'k = y′(3) = 2 · 3 = 6. y − 9 = 6(x − 3) ger y = 6x − 9.'],
      ['A', 'f(x) = 5e⁰·²ˣ beskriver antalet bakterier (tusental) efter x timmar. Vad är f′(0)?', '1, alltså ökar antalet med cirka tusen bakterier per timme vid start', '5', '0,2', '0,04', 'f′(x) = 5 · 0,2 · e⁰·²ˣ = e⁰·²ˣ. f′(0) = e⁰ = 1 (tusental per timme).']
    ],
    [ // Grafer, extrempunkter och optimering
      ['E', 'Vad gäller för derivatan i en maximipunkt (med vågrät tangent)?', 'f′(x) = 0', 'f′(x) > 0', 'f′(x) saknas alltid', 'f(x) = 0', 'I en stationär punkt är tangenten vågrät, alltså är lutningen noll.'],
      ['E', 'Om f′(x) > 0 i ett intervall är funktionen där…', 'växande', 'avtagande', 'konstant', 'lika med noll', 'Positiv derivata betyder positiv lutning, alltså att grafen går uppåt.'],
      ['E', 'Var har f(x) = x² − 4x sin stationära punkt?', 'x = 2', 'x = 4', 'x = −2', 'x = 0', 'f′(x) = 2x − 4 = 0 ger x = 2.'],
      ['C', 'Vilka x-värden ger stationära punkter för f(x) = x³ − 3x?', 'x = 1 och x = −1', 'Bara x = 0', 'x = 3', 'x = √3', 'f′(x) = 3x² − 3 = 0 ger x² = 1, alltså x = ±1.'],
      ['C', 'f(x) = x³ − 3x har en stationär punkt där x = 1. Vilken typ är det?', 'Minimipunkt', 'Maximipunkt', 'Terrasspunkt', 'Ingen stationär punkt', 'f″(x) = 6x. f″(1) = 6 > 0, så grafen är konvex (glad mun) och punkten är ett minimum.'],
      ['C', 'Vilket är det största värdet för f(x) = −x² + 6x − 5?', '4', '3', '−5', '9', 'f′(x) = −2x + 6 = 0 ger x = 3. f(3) = −9 + 18 − 5 = 4.'],
      ['A', 'Ett rektangulärt område ska stängslas in med 40 m stängsel. Vilken är den största möjliga arean?', '100 m²', '40 m²', '400 m²', '80 m²', 'Om sidorna är x och 20 − x blir arean A = x(20 − x). A′ = 20 − 2x = 0 ger x = 10, alltså en kvadrat med arean 100 m².'],
      ['A', 'Vilken typ av punkt har f(x) = x³ där x = 0?', 'Terrasspunkt', 'Maximipunkt', 'Minimipunkt', 'Ingen stationär punkt', 'f′(0) = 0, men f′(x) = 3x² ≥ 0 på båda sidor. Funktionen växer hela tiden och planar bara ut, alltså en terrasspunkt.']
    ],
    [ // Integraler
      ['E', 'Vilken är en primitiv funktion till f(x) = 2x?', 'x²', '2', '2x²', 'x', 'Derivatan av x² är 2x, så x² (eller x² + C) är en primitiv funktion.'],
      ['E', 'Beräkna integralen av 3 från x = 0 till x = 2.', '6', '3', '2', '0', 'Primitiv funktion 3x. 3 · 2 − 3 · 0 = 6, vilket är arean av en rektangel med höjden 3 och bredden 2.'],
      ['E', 'Vad betyder integralen av f(x) från a till b om f(x) > 0?', 'Arean mellan grafen och x-axeln från a till b', 'Lutningen där x = b', 'Funktionens största värde', 'Antalet nollställen', 'När funktionen är positiv är den bestämda integralen lika med arean under grafen.'],
      ['C', 'Beräkna integralen av x² från x = 0 till x = 3.', '9', '27', '3', '6', 'F(x) = x³/3. F(3) − F(0) = 27/3 − 0 = 9.'],
      ['C', 'Bestäm en primitiv funktion till f(x) = 6x² − 4x.', '2x³ − 2x² + C', '12x − 4', '6x³ − 4x² + C', '3x³ − 2x² + C', 'Höj exponenten och dela: 6x³/3 − 4x²/2 = 2x³ − 2x².'],
      ['C', 'Bestäm en primitiv funktion till f(x) = e³ˣ.', 'e³ˣ/3 + C', '3e³ˣ + C', 'e³ˣ + C', '3xe³ˣ + C', 'Kontrollera genom att derivera: D(e³ˣ/3) = 3e³ˣ/3 = e³ˣ.'],
      ['A', 'Beräkna arean mellan y = x och y = x² från x = 0 till x = 1.', '1/6', '1/2', '1/3', '5/6', 'Mellan 0 och 1 ligger y = x överst. Integralen av (x − x²) blir 1/2 − 1/3 = 1/6.'],
      ['A', 'Beräkna integralen av (4x³ + 1) från x = 1 till x = 2.', '16', '15', '17', '18', 'F(x) = x⁴ + x. F(2) − F(1) = (16 + 2) − (1 + 1) = 16.']
    ],
    [ // Trigonometri
      ['E', 'Vad är sin 30°?', '1/2', '√3/2', '1', '1/√2', 'Ett exakt värde att kunna: sin 30° = 1/2.'],
      ['E', 'Vad är cos 90°?', '0', '1', '−1', '1/2', 'Vid 90° är punkten på enhetscirkeln (0, 1). Cosinus är x-koordinaten, alltså 0.'],
      ['E', 'I enhetscirkeln motsvarar sin v…', 'y-koordinaten', 'x-koordinaten', 'radien', 'vinkeln', 'Punkten på enhetscirkeln har koordinaterna (cos v, sin v).'],
      ['C', 'I triangeln ABC är a = 8, b = 5 och vinkeln C = 60°. Hur lång är sidan c?', '7', '√89', '13', '3', 'Cosinussatsen: c² = 64 + 25 − 2 · 8 · 5 · 0,5 = 49, så c = 7.'],
      ['C', 'Hur stor är arean av en triangel med sidorna 6 och 10 och mellanliggande vinkel 30°?', '15 areaenheter', '30 areaenheter', '60 areaenheter', '26 areaenheter', 'Areasatsen: T = (6 · 10 · sin 30°)/2 = 60 · 0,5 / 2 = 15.'],
      ['C', 'sin v = 0,5 och 0° < v < 180°. Vilka vinklar gäller?', '30° och 150°', 'Bara 30°', '60° och 120°', '30° och 330°', 'sin(180° − v) = sin v, så både 30° och 180° − 30° = 150° ger sinusvärdet 0,5.'],
      ['A', 'I triangeln ABC är vinkeln A = 30°, a = 5 och b = 8. Hur många trianglar uppfyller det?', 'Två', 'En', 'Ingen', 'Tre', 'Sinussatsen: sin B = 8 · 0,5 / 5 = 0,8. B ≈ 53° eller B ≈ 127°. Båda fungerar eftersom 30° + 127° < 180°.'],
      ['A', 'Vad är cos(180° − v) om cos v = 0,6?', '−0,6', '0,6', '0,4', '−0,4', 'Spegling i y-axeln i enhetscirkeln byter tecken på x-koordinaten: cos(180° − v) = −cos v.']
    ]
  ],
  'Svenska 2': [
    [ // Utredande text
      ['E', 'Vad ska inledningen i en utredande text innehålla?', 'Syfte och frågeställning', 'En sammanfattning av alla källor', 'Din slutsats', 'En lista över källorna', 'Inledningen presenterar ämnet och berättar vad texten ska utreda.'],
      ['E', 'Vilken stil passar en utredande text?', 'Saklig och neutral', 'Personlig och känsloladdad', 'Skämtsam och talspråklig', 'Poetisk med många metaforer', 'En utredande text ska ge en allsidig och saklig bild av en fråga.'],
      ['E', 'Vad är ett referat?', 'Att med egna ord återge vad en källa säger', 'Att kopiera text ordagrant utan källa', 'Att hitta på egna fakta', 'Att skriva en dikt om källan', 'Ett referat återger innehållet med egna ord och anger alltid källan.'],
      ['C', 'Vilken formulering är en bra referatmarkör?', '”Enligt Anna Svensson i Svenska Dagbladet …”', '”Jag tycker att …”', '”Alla vet ju att …”', '”Det är självklart att …”', 'En referatmarkör visar tydligt att det är källans tankar, inte dina.'],
      ['C', 'Vad prövar man med källkritikens kriterium ”tendens”?', 'Om källan har ett intresse av att vinkla informationen', 'Hur gammal källan är', 'Om källan är äkta', 'Om källan bygger på andra källor', 'Tendens handlar om partiskhet, till exempel om ett företag skriver om sin egen produkt.'],
      ['C', 'Varför ska man ha källhänvisningar?', 'För att läsaren ska kunna kontrollera var informationen kommer ifrån', 'För att texten ska bli längre', 'För att slippa skriva egna meningar', 'För att det ser fint ut', 'Källhänvisningar gör texten trovärdig och visar vad som är andras tankar.'],
      ['A', 'Vad skiljer en utredande text från en argumenterande?', 'Den utredande belyser en fråga från flera håll, den argumenterande driver en tes', 'Den argumenterande belyser en fråga från flera håll, den utredande driver en tes', 'Det är samma sak', 'Den utredande får inte ha källor', 'I en utredande text väger du olika perspektiv mot varandra. I en argumenterande text vill du övertyga om en åsikt.'],
      ['A', 'Vad är skillnaden mellan citat och referat?', 'Citat återger exakta ord inom citattecken, referat återger innehållet med egna ord', 'Referat återger exakta ord, citat använder egna ord', 'Citat behöver ingen källa', 'Referat är alltid längre än originalet', 'Båda kräver källhänvisning. Citat används när den exakta formuleringen är viktig.']
    ],
    [ // Argumenterande tal och retorik
      ['E', 'Vad är en tes?', 'Det påstående man vill övertyga om', 'Ett motargument', 'En källa', 'Talets avslutning', 'Tesen är huvudpåståendet, till exempel ”Skoldagen bör börja senare”.'],
      ['E', 'Vad betyder logos?', 'Att övertyga med fakta och logik', 'Att övertyga med känslor', 'Att övertyga med trovärdighet', 'Att avsluta talet', 'Logos bygger på förnuft: statistik, fakta och logiska resonemang.'],
      ['E', 'Vad betyder pathos?', 'Att väcka känslor hos publiken', 'Att använda fakta och statistik', 'Talarens trovärdighet', 'Talets disposition', 'Pathos kan vara en gripande berättelse som får publiken att känna något.'],
      ['C', 'Varför bemöter man motargument i ett argumenterande tal?', 'För att visa att man har tänkt på andra sidan och stärka sin egen tes', 'För att byta åsikt', 'För att göra talet längre', 'För att förvirra publiken', 'Om du bemöter motargumenten blir din argumentation mer trovärdig.'],
      ['C', 'Vilket exempel bygger på ethos?', '”Jag har arbetat som sjuksköterska i tio år.”', '”Över 50 procent av eleverna sover för lite.”', '”Tänk dig hur det känns att vara ensam.”', '”Därför måste vi agera nu.”', 'Ethos handlar om talarens trovärdighet, till exempel erfarenhet eller kunskap.'],
      ['C', 'Vad är en retorisk fråga?', 'En fråga som inte kräver svar utan ska få publiken att tänka', 'En fråga som publiken ska svara på högt', 'En fråga i en enkät', 'En fråga utan frågetecken', 'Exempel: ”Vill vi verkligen ha det så här?” Svaret är underförstått.'],
      ['A', 'Vilket argument har bäst belägg?', '”Skoldagen bör börja senare eftersom forskning visar att tonåringar behöver mer sömn.”', '”Skoldagen bör börja senare för att jag vill det.”', '”Alla vet att skolan börjar för tidigt.”', '”Skoldagen är dum.”', 'Ett starkt argument har ett skäl som stöds av något kontrollerbart, till exempel forskning.'],
      ['A', 'Vad kallas argumentationsfelet där man angriper personen i stället för argumentet?', 'Personangrepp (ad hominem)', 'Halmgubbe', 'Cirkelresonemang', 'Ethos', 'Exempel: ”Hon kan inget om klimatet, hon är ju bara 16.” Det angriper personen, inte argumentet.']
    ],
    [ // Litteraturhistoria
      ['E', 'Vilken epok satte förnuftet i centrum?', 'Upplysningen', 'Romantiken', 'Realismen', 'Modernismen', 'Under 1700-talets upplysning ville man förklara världen med förnuft och vetenskap.'],
      ['E', 'Vilken epok betonade känslor, natur och fantasi?', 'Romantiken', 'Upplysningen', 'Realismen', 'Naturalismen', 'Romantiken var en reaktion mot upplysningens förnuftstro.'],
      ['E', 'Vem skrev Ett dockhem?', 'Henrik Ibsen', 'August Strindberg', 'Voltaire', 'Franz Kafka', 'Ibsens pjäs från 1879 handlar om Nora som till slut lämnar sitt äktenskap.'],
      ['C', 'Vad kännetecknar realismen?', 'Verklighetstrogna skildringar av vardag och samhällsproblem', 'Sagor och övernaturliga väsen', 'Fri form helt utan handling', 'Hyllningar av kungar och hjältar', 'Realisterna ville visa samhället som det var, ofta med kritik.'],
      ['C', 'Vilken epok hör Candide av Voltaire till?', 'Upplysningen', 'Romantiken', 'Modernismen', 'Realismen', 'Candide (1759) är en satir som driver med naiv optimism och kritiserar kyrka och makt.'],
      ['C', 'Vad ansåg naturalisterna styr människan?', 'Arv och miljö', 'Ödet och gudarna', 'Fri vilja', 'Förnuftet', 'Naturalismen, till exempel hos Émile Zola, såg människan som formad av arv och miljö.'],
      ['A', 'Vad är typiskt för modernistisk lyrik som Edith Södergrans?', 'Fri vers utan fast rim och rytm', 'Strikt rim och versmått', 'Långa hjältedikter', 'Psalmer', 'Modernisterna bröt med traditionella former för att uttrycka nya upplevelser.'],
      ['A', 'Varför räknas Strindbergs Röda rummet (1879) som en vändpunkt i svensk litteratur?', 'Den inledde realismen i Sverige med skarp samhällskritik', 'Den var den första romanen på svenska', 'Den startade romantiken', 'Den skrevs på latin', 'Romanen satiriserade bland annat press, politik och affärsliv och brukar ses som starten för det moderna genombrottet i Sverige.']
    ],
    [ // Litteraturanalys
      ['E', 'Vad är ett tema?', 'Det övergripande ämnet som texten handlar om på djupet', 'Namnet på huvudpersonen', 'Platsen där handlingen utspelar sig', 'Antalet kapitel', 'Ett tema kan till exempel vara utanförskap, makt eller kärlek.'],
      ['E', 'Vad är en metafor?', 'Ett bildligt uttryck utan ”som”, till exempel ”livet är en resa”', 'En jämförelse med ”som”', 'En kraftig överdrift', 'En upprepning av samma ljud', 'En liknelse använder ”som” (”stark som en björn”), en metafor gör det inte.'],
      ['E', 'Vad är en jag-berättare?', 'En berättare som själv är en person i berättelsen', 'En berättare som vet allt om alla', 'Alltid författaren själv', 'En berättare som bara beskriver miljöer', 'Jag-berättaren ser bara det personen själv upplever.'],
      ['C', 'Vad är skillnaden mellan tema och motiv?', 'Temat är det övergripande ämnet, motivet är en konkret återkommande situation eller bild', 'Motivet är det övergripande ämnet, temat är en konkret situation', 'Det finns ingen skillnad', 'Motivet är alltid titeln', 'Exempel: motivet ”en resa” kan bära temat ”att växa upp”.'],
      ['C', 'Vad kallas det när en sak får mänskliga egenskaper?', 'Besjälning (personifikation)', 'Liknelse', 'Allitteration', 'Ironi', 'Exempel: ”Vinden viskade i träden.”'],
      ['C', 'Vad innebär indirekt personskildring?', 'Läsaren förstår personen genom handlingar och repliker', 'Berättaren säger rakt ut hur personen är', 'Personen beskrivs med en lista', 'Personen saknar namn', 'Indirekt: ”Hon smällde igen dörren.” Direkt: ”Hon var arg.”'],
      ['A', 'Varför är det viktigt att koppla en text till sin epok i en analys?', 'Det hjälper att förstå textens idéer, stil och vad den reagerade mot', 'Det gör analysen kortare', 'Det är bara för att visa årtal', 'Epoken spelar ingen roll', 'En text är ofta ett svar på sin tid. Därför fördjupar epoken tolkningen.'],
      ['A', 'Vad är en opålitlig berättare?', 'En berättare vars version läsaren har skäl att ifrågasätta', 'En berättare som ljuger om författarens namn', 'En berättare utan namn', 'Alltid en berättare i tredje person', 'Berättaren kan vara naiv, partisk eller förvirrad, och läsaren märker att allt inte stämmer.']
    ],
    [ // Språkhistoria
      ['E', 'Från vilket år räknas nysvenskan?', '1526', '800', '1225', '1900', 'År 1526 kom Nya testamentet ut på svenska, och det räknas som startpunkten för nysvenskan.'],
      ['E', 'Vilket språk har gett svenskan flest nya lånord på senare tid?', 'Engelska', 'Latin', 'Grekiska', 'Lågtyska', 'Under 1900- och 2000-talet har engelskan dominerat, till exempel mejl och jobb.'],
      ['E', 'Vad var hansan, som påverkade svenskan under medeltiden?', 'Ett tyskt handelsförbund', 'En kunglig ätt', 'En kyrklig orden', 'En vikingaflotta', 'Genom hansan kom många lågtyska ord, till exempel betala och fönster.'],
      ['C', 'Varför räknas 1526 som nysvenskans början?', 'Då kom Nya testamentet ut på svenska', 'Då tog vikingatiden slut', 'Då grundades Svenska Akademien', 'Då uppfanns runskriften', 'Bibelöversättningen spreds över landet och påverkade stavning och språk.'],
      ['C', 'Vilket ord är ett franskt lånord?', 'Fåtölj', 'Mejl', 'Fönster', 'Betala', 'Under 1600- och 1700-talet lånade svenskan många franska ord, till exempel fåtölj och trottoar.'],
      ['C', 'Vad skrevs runsvenska med?', 'Runor', 'Latinska bokstäver', 'Kyrilliska bokstäver', 'Bildtecken', 'Runsvenskan (ca 800–1225) kallas så just för att den skrevs med runor, till exempel på runstenar.'],
      ['A', 'Under vilken tid kom flest franska lånord in i svenskan?', '1600- och 1700-talet', 'Vikingatiden', '1900-talet', 'Medeltiden', 'Franskan var då överklassens och kulturens språk i Europa.'],
      ['A', 'Vad är ett arvord?', 'Ett ord som har funnits i språket sedan urnordisk tid', 'Ett ord som lånats från engelskan', 'Ett nyskapat ord', 'Ett ord från ett minoritetsspråk', 'Exempel på arvord är mor, hus och vatten. De är inte lånade utan har ärvts genom språkets historia.']
    ],
    [ // Språklig variation och nordiska språk
      ['E', 'Vad är en dialekt?', 'Ett språk som är knutet till ett geografiskt område', 'Ett språk som är knutet till en ålder', 'Ett hemligt språk', 'Ett minoritetsspråk', 'Exempel är skånska och gotländska.'],
      ['E', 'Vilket är ett av Sveriges nationella minoritetsspråk?', 'Meänkieli', 'Engelska', 'Tyska', 'Arabiska', 'De fem nationella minoritetsspråken är finska, meänkieli, samiska, romani chib och jiddisch.'],
      ['E', 'Vilka grannspråk förstår svenskar oftast bäst?', 'Norska och danska', 'Finska och isländska', 'Tyska och engelska', 'Ryska och polska', 'Norska och danska är nära släkt med svenska. Finska tillhör en helt annan språkfamilj.'],
      ['C', 'Vad är en sociolekt?', 'Ett språk som är typiskt för en viss social grupp', 'Ett språk för ett geografiskt område', 'Ett språk från en viss tid', 'Ett fackspråk', 'Till exempel kan ungdomar, yrkesgrupper eller samhällsklasser ha egna sätt att tala.'],
      ['C', 'Varför är det ofta lättare för svenskar att läsa danska än att förstå det talat?', 'Stavningen liknar svenskan men uttalet skiljer sig mycket', 'Danska har helt andra ord', 'Danska skrivs med andra bokstäver', 'Danska saknar vokaler', 'Det danska uttalet är ofta otydligt för svenska öron, men skriften känns igen.'],
      ['C', 'Hur många nationella minoritetsspråk har Sverige?', 'Fem', 'Två', 'Tre', 'Tio', 'Finska, meänkieli, samiska, romani chib och jiddisch.'],
      ['A', 'Vad är en etnolekt?', 'Ett sätt att tala som har påverkats av andra modersmål och används i flerspråkiga miljöer', 'En dialekt i Norrland', 'Ett gammalt skriftspråk', 'Ett teckenspråk', 'Etnolekter uppstår ofta i flerspråkiga förorter och används även av dem som har svenska som modersmål.'],
      ['A', 'Varför har samiska en särskild ställning i Sverige?', 'Samerna är ett urfolk och samiska är ett nationellt minoritetsspråk', 'Samiska är Sveriges officiella huvudspråk', 'Samiska talas av flest personer i Sverige', 'Samiska är en dansk dialekt', 'Samerna är Sveriges urfolk, och samiska skyddas genom lagen om nationella minoriteter.']
    ]
  ]
};
