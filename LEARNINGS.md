# Learnings — Min Ferie

Løpende logg over hva som funker, hva som ikke funker og kjente feil. Nyeste øverst.
Ingen bestillingsreferanser, saldoer eller andre personlige detaljer her — repoet er offentlig.

---

## 2026-11-27 — Vietnam 2027 + bryter mellom turer

### Mål og resultat
- Mål: legge Vietnam-turen (30. jan – 13. feb 2027) inn ved siden av Thailand, med en bryter, og vurdere hvilke mellomlandinger som trenger overnatting.
- Resultat: begge turene ligger i appen, valgt tur huskes, og Vietnam viser tydelig hva som mangler (to fly + hotell). Alt publisert via GitHub Pages.

### Arkitektur: én fil per tur
- All turdata bor i `src/turer/<tur>.ts` som et `Tur`-objekt (typer i `types.ts`, register i `index.ts`). Komponentene leser fra `useTur()` og har ingen hardkodet turinnhold.
- Valgt tur: `?tur=…` → `localStorage` (`min-ferie-tur`) → første tur som ikke er over. `beregnReisefase(nå, tur)` tar turen som argument.
- Faner styres av `tur.faner`; en fane som ikke finnes for turen faller tilbake til forsiden. Gi `KartSeksjon` `key={tur.id}` og panelet `key={tur.id-tab}` så tilstand nullstilles ved bytte.
- Planlagte, men ikke bestilte, flyvninger er egne data (`mangler`, `manglePaths`) og vises som rosa stiplet rute + «Mangler»-boks. Det gjør hull synlige uten å påstå noe om rute eller hotell.

### Funker
- **Ikke fyll hull med oppdiktet innhold.** Hotell «Ikke booket ennå», datoer merket som plassholdere og MANGLER-tekster i reiseplanen er bedre enn gjetninger.
- **Les billetten selv.** MarkItDown gjorde PDF-en til lesbar tekst. Sjekk at flytider er lokal tid, og regn om til Oslo-tid før noe legges i kalenderen (KL 897 lander 09:55 Beijing = 02:55 Oslo; KL 896 går 11:10 Shanghai = 04:10 Oslo).
- **Sjekk kalenderen først.** Flyene lå allerede i Outlook; `create_flight_event` hoppet over dem (idempotent), så ingenting ble duplisert.
- **Test begge turene i Playwright** mot `vite --port 5199`: faner per tur, tittel, ingen konsollfeil.
- **Vurdering av mellomlandinger.** Overnatting kreves bare når neste fly ikke kan nås samme dag (Shanghai før KL 896 11:10). Separate billetter betyr ingen beskyttelse ved forsinkelse, og bagasje må hentes og sjekkes inn på nytt: velg avgang etter ca. 13:30 i Beijing.

### Funker ikke / fallgruver
- **`whileInView`-innhold mangler i fullside-skjermbilder.** Scroll gradvis nedover (300 px om gangen) og vent ca. 3 s før `screenshot(full_page=True)`.
- **Blandede linjeskift (CRLF/LF) og BOM i kildefilene.** Strengerstatning via skript må normalisere til `\n`, og skrive tilbake med opprinnelig linjeskift og BOM. Ellers mislykkes treff som ser riktige ut.
- **Store heredocs i shell med `'''` eller manglende avslutter** gir «unexpected EOF». Skriv skriptet til en fil og kjør den.
- **Scratchpad-mappen finnes ikke alltid.** Lag den (`mkdir -p`) før du skriver dit.
- **`git push` ble avvist: andre økter hadde pushet 23 commits til `main`.** `git pull --rebase` ga konflikter i 4 filer som begge sider hadde omstrukturert. Raskeste løsning: avbryt, `git reset --hard origin/main`, hent de uberørte filene fra egen commit (`git checkout <sha> -- <filer>`), og gjør de få sammenflettede endringene på nytt mot den nye basen.
- **Kjør `git fetch` og sjekk `origin/main` før større refaktorering.** Da vises parallelt arbeid før man bygger på gammel base.
- **Offentlig repo + GitHub Pages:** bestillingsreferanser og lignende skal ikke i kode, README eller commit-meldinger. Skrubbet ut av historikken med `git filter-branch` (tree-filter + msg-filter) og `--force-with-lease`.
- **`npm run lint` kan ta over to minutter** her (flytt den til bakgrunnen). `tsc -b` og `vite build` er raske nok til å kjøre hver gang.
- **Pages cacher i 10 minutter** (`Cache-Control: max-age=600`). Sjekk den publiserte JS-filen med `curl` (grep etter en ny streng) før du konkluderer at noe ikke er deployet; be om hard refresh (Ctrl+Shift+R).

### Rutiner
- Alltid direkte til `main`; ingen ekstra branches. Etter push: `gh run list --limit 1` til jobben er grønn.
- Ingen «Co-Authored-By»-linjer i commit-meldinger i dette repoet.
- `<title>` settes per tur i `App.tsx` (`document.title`); `index.html` har nøytral tittel.
- Når Vietnam-flyene og hotellene bookes: oppdater `vietnam.ts` (`MANGLER_VN`, `manglePaths`, hotell, `UTGIFTER_VN`, `HUSKELISTE_VN`).

## 2026-11-30 — Vietnam-planen oppdatert fra regnearket

- Mål: erstatte den gamle Vietnam-planen (kun to stopp) med den ferdige planen fra Hildes regneark.
- Resultat: ny rute (Beijing, Vung Tau, Ho Chi Minh City, Long Hai, Ho Chi Minh City, Shanghai, Oslo), seks betalte hoteller, dag-for-dag-plan, utgifter, mangler og huskeliste. Arkivfanene i regnearket er ikke med.
- Bestillingskoder ligger i en gitignored lokal fil og vises bare lokalt; det offentlige bygget ble sjekket uten dem.
- Når fly og biler bookes: oppdater `MANGLER_VN`, `manglePaths`, `UTGIFTER_VN` og `HUSKELISTE_VN` i `vietnam.ts`.
