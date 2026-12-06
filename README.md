# Pluggrummet

Pluggrummet är en gratis pluggapp för gymnasiet med AI-hjälp, quiz, lektioner, formelblad och läsavsnitt. Just nu finns kurserna Kemi 1, Fysik 2, Matematik 3c och Svenska 2.

Appen: https://sebpol2008.github.io/pluggrummet/

Pluggrummet är ett **privat hobbyprojekt**. Det är inget företag, ingen skola och ingen officiell tjänst.

---

## Ansvarsfriskrivning: läs detta innan du använder appen

**Du använder Pluggrummet helt på egen risk.**

- Appen tillhandahålls **i befintligt skick ("as is")**, utan några garantier. Det finns inga löften om att den alltid fungerar, att den är felfri eller att din data finns kvar.
- **Den som har gjort appen ansvarar inte** för någon skada eller förlust som uppstår när du använder appen. Det gäller till exempel:
  - fel svar från AI:n eller fel i quiz, lektioner, formelblad eller läsavsnitt
  - sämre betyg, missade inlämningar eller problem i skolan
  - fusk, plagiat eller brott mot skolans regler när du använder AI-skrivna texter
  - data som försvinner, till exempel chattar, pluggpaket, quizresultat eller texter
  - att din Gemini-nyckel eller ditt Google-konto används av någon annan
  - avbrott, buggar eller ändringar hos Google, Firebase, GitHub eller andra tjänster som appen bygger på
- **Du ansvarar själv** för vad du skriver, vad du laddar upp och hur du använder svaren.
- Appen kan ändras, pausas eller stängas ner när som helst, utan förvarning.

Genom att använda appen godkänner du detta.

---

## Vad sparas, och var?

| Vad | Var | Vem kan se det |
|---|---|---|
| Allt du gör i appen | I webbläsaren på din egen enhet | Bara den som använder enheten |
| Namn, e-post, kurser, nivåer, lästa kapitel, quizresultat, sparade paket, chattar och skrivträning, **om du loggar in** | Google Firebase, servrar i Stockholm | Du via appen. Den som driver appen har teknisk åtkomst som administratör. |
| Din Gemini-nyckel | På din enhet. I ditt konto **bara om du själv kryssar i det.** | Samma som ovan |
| Det du skriver till AI:n och filer du laddar upp | Skickas till **Google Gemini** för att få ett svar | Google. På gratisnivån får Google använda innehållet för att förbättra sina tjänster, och människor kan läsa det. |

**Ditt lösenord når aldrig appen.** Inloggningen sker hos Google.

Säkerhetsreglerna i databasen gör att varje inloggad person bara kan läsa och skriva sin egen data. Ingen annan användare kan se den.

## Risker du ska känna till

1. **AI:n kan ha fel.** Kontrollera viktiga svar mot boken, facit eller din lärare.
2. **Skriv aldrig något privat till AI:n**, till exempel personnummer, adresser, lösenord, hälsouppgifter eller saker om andra personer.
3. **Följ skolans regler.** Lämna inte in AI-skrivna texter som dina egna.
4. **Håll din Gemini-nyckel hemlig.** Den som har den kan använda din gratiskvot.
5. **Skydda ditt Google-konto** med tvåstegsverifiering. Kontot är nyckeln till din data.
6. **Spara viktiga texter på ett annat ställe också.** Data i appen kan försvinna.

## Kostar det något?

Nej. Appen använder bara gratistjänster (Google Gemini gratisnivå, Firebase Spark och GitHub Pages), och inget betalkort är kopplat. Om en gratiskvot tar slut slutar funktionen att fungera tills kvoten nollställs. Det kostar inga pengar.

## Dina rättigheter

- Du kan när som helst **logga ut**. Det som finns på din enhet ligger kvar.
- Du kan **radera ditt konto och all din data i molnet** under *Inställningar → Konto och synk → Radera mitt konto*.
- Du kan radera allt på din enhet under *Inställningar → Radera all sparad data*.
- Har du frågor kan du höra av dig till den som gav dig länken till appen.

## Tjänster som appen använder

- [Google Gemini API](https://ai.google.dev/), för AI-svaren
- [Google Firebase](https://firebase.google.com/), för inloggning och synk
- [GitHub Pages](https://pages.github.com/), där appen ligger
- Öppna bibliotek från CDN: MathJax, marked, DOMPurify, mammoth, JSZip och pptxgenjs
