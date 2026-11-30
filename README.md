# Min Ferie — reisedashboard

Et moderne reisedashboard for to turer, med bryter øverst på siden:

| Tur | Periode | Rute |
| --- | --- | --- |
| **Thailand 2026** | 11. aug – 2. sep 2026 | BGO → CPH → AMS → Bangkok · Koh Samui · Phuket · Bangkok |
| **Vietnam 2027** | 29. jan – 14. feb 2027 | BGO → OSL → AMS → Beijing · Vung Tau · Ho Chi Minh City · Long Hai · Ho Chi Minh City · Shanghai → AMS → OSL → BGO |

Bygget med React 19, Framer Motion og Tailwind CSS. Gir en interaktiv oversikt over destinasjoner, animert rutekart, nedtelling, reiseplan, budsjett og huskeliste.

> **Live demo:** [kevinha98.github.io/reiser](https://kevinha98.github.io/reiser/)

---

## Bryteren Thailand / Vietnam

- Bryteren ligger øverst på siden (`TurVelger`). Valget huskes i `localStorage` (`min-ferie-tur`).
- Hele siden følger valgt tur: tittel, nedtelling, «Akkurat nå»-kort, destinasjoner, kart, reiseplan, budsjett, huskeliste, footer og dato-simulator.
- Uten lagret valg åpnes den **første turen som ikke er over ennå** (i dag: Vietnam, siden Thailand er ferdig).
- Direktelenke: `?tur=vietnam` eller `?tur=thailand`.
- Faner som ikke finnes for en tur skjules. Vietnam har **Forside, Budsjett og Huskeliste**; Thailand har i tillegg **Lounger**. Aktiviteter ligger inne i reiseplanen (tidslinjen) for hver dag.

## Funksjoner

| Funksjon | Beskrivelse |
| --- | --- |
| **Nedtelling** | Sanntids nedtelling til første avgang (Thailand: BGO 11. aug kl. 05:50 · Vietnam: BGO 29. jan kl. 17:45) |
| **Akkurat nå-kort** | Viser fase (før / under / etter), dag X av Y og neste stopp |
| **Destinasjonskort** | 3D-tilt-kort per reisestopp |
| **Rutekart** | Animert SVG-kart med klikkbare stopp, flyinfo og hotell |
| **Flykort** | Utreise og hjemreise ben for ben (kan foldes sammen), med flagg, flyselskap og byttetid |
| **Mangler-boks** | Vietnam: viser flyvninger som ikke er bestilt, og stiplede ruter på kartet |
| **Reiseplan** | Dag-for-dag tidslinje med aktivitetskort og «Nå»-markør |
| **Budsjett** | Transport og overnatting, uoppgjorte poster |
| **Huskeliste** | Kategorisert sjekkliste per tur (ren visning, ingen lagring) |
| **Dato-simulator** | Skjult verktøy for å teste faser: åpne med `?sim` (valgt dato huskes i `min-ferie-simdato`) eller `?dato=YYYY-MM-DD` |

---

## Reiseplan

### Thailand 2026

| Datoer | Destinasjon | Hotell | Netter |
| --- | --- | --- | --- |
| 11. aug | Avreise BGO → CPH → AMS → BKK (Business Class) | — | — |
| 12.–15. aug | Bangkok | Hope Land Hotel Sukhumvit 8 | 3 |
| 15.–22. aug | Koh Samui | Lamai Coconut Beach Resort | 7 |
| 22.–29. aug | Phuket | Chanalai Flora Resort, Kata Beach | 7 |
| 29. aug – 1. sep | Bangkok | Mandarin Hotel Centre Point | 3 |
| 1. sep | Hjemreise BKK → AMS → CPH → BGO | — | — |

### Vietnam 2027

Kilde: e-billett (KLM, utstedt 27. nov 2026 med SAS-bonuspoeng; skatter 1 232 kr + servicegebyr 900 kr = 2 132 kr).

| Dato | Flyvning | Tid |
| --- | --- | --- |
| Lør 30. jan | KL 1200 OSL → AMS | 12:35 → 14:30 |
| Lør 30. jan | KL 897 AMS → PEK (Beijing) | 15:55 → 09:55 (+1) |
| Lør 13. feb | KL 896 PVG (Shanghai, T1) → AMS | 11:10 → 18:25 |
| Lør 13. feb | KL 1207 AMS → OSL | 20:55 → 22:40 |

**Mangler ennå (egne billetter, ikke bestilt):**

- Beijing → Ho Chi Minh City, 31. jan. Bagasjen er kun sjekket til Beijing, så den må hentes og sjekkes inn på nytt.
- Vietnam → Shanghai, 12. feb. Må lande kvelden før, siden KL 896 går 11:10.
- Hotell i Vietnam og i Shanghai (12. feb), samt resten av ruten i Vietnam.

**Mellomlandinger:** Amsterdam 30. jan (1t 25m) og 13. feb (2t 30m) er på samme billett og trenger ingen overnatting. Beijing 31. jan trenger ingen overnatting, men velg fly videre etter ca. 13:30 (separate billetter). Shanghai 12. feb **krever** overnatting nær Pudong, siden KL 896 går 11:10.

Plassholderne i appen er Ho Chi Minh City (31. jan – 12. feb, 12 netter) og Shanghai (12.–13. feb, 1 natt). Tet (vietnamesisk nyttår) er 6. feb 2027, med høysesong og stengte steder.

---

## Teknisk stack

| Lag | Teknologi |
| --- | --- |
| **Rammeverk** | [React 19](https://react.dev/) + [TypeScript 6](https://www.typescriptlang.org/) |
| **Byggverktøy** | [Vite 8](https://vitejs.dev/) med `base: './'` for GitHub Pages |
| **Styling** | [Tailwind CSS 3.4](https://tailwindcss.com/) + egne glass-verktøyklasser |
| **Animasjon** | [Framer Motion 11](https://www.framer.com/motion/) |
| **Ikoner** | [Lucide React](https://lucide.dev/) |
| **Fonter** | DM Sans + Inter via Google Fonts |
| **Bilder** | Unsplash CDN (Thailand). Vietnam-kortene har ingen bilder ennå |
| **Publisering** | [GitHub Actions](https://github.com/features/actions) → [GitHub Pages](https://pages.github.com/) |
| **Lagring i nettleser** | `min-ferie-tur` (valgt tur) og `min-ferie-simdato` (simulert dato) |

---

## Kom i gang

Krever [Node.js](https://nodejs.org/) v18+ (testet på v22) og npm.

```bash
git clone https://github.com/kevinha98/reiser.git
cd reiser
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # tsc -b + vite build → ./dist/
npm run preview    # forhåndsvis produksjonsbygget
npm run lint
```

Automatisk publisering ved push til `main`: `npm ci → npm run build → deploy ./dist → GitHub Pages`.

---

## Prosjektstruktur

```text
min-ferie/
├── .github/workflows/deploy.yml   # GitHub Actions → Pages
├── public/                        # Statiske filer
├── scripts/                       # Playwright-tester og WCAG-revisjon (axe-core)
├── src/
│   ├── turer/                     # Én fil per tur — det er her turdata bor
│   │   ├── types.ts               # Tur, KartData, ReiseEvent, FlygLeg m.fl.
│   │   ├── thailand.ts            # Kart, flyvninger, tidslinje og Tur-objekt for Thailand
│   │   ├── vietnam.ts             # Alt for Vietnam (billett, mangler, huskeliste)
│   │   └── index.ts               # TURER, hentTur(), standardTur()
│   ├── context/
│   │   ├── Tur.tsx / tur-context.ts          # Valgt tur (URL → localStorage → standard)
│   │   └── Reisefase.tsx / reisefase-context.ts  # Fase, dag X av Y, simulert dato
│   ├── lib/
│   │   ├── reisefase.ts           # beregnReisefase(nå, tur)
│   │   └── land.ts                # IATA → land (flagg)
│   ├── components/
│   │   ├── TurVelger.tsx          # Bryter Thailand / Vietnam
│   │   ├── Header.tsx · NaKort.tsx · Destinasjoner.tsx · DestinasjonKort.tsx
│   │   ├── KartSeksjon.tsx        # Animert SVG-rutekart + flykort + mangler-boks
│   │   ├── Tidslinje.tsx · Budsjett.tsx · Huskeliste.tsx
│   │   ├── Lounger.tsx            # Kun Thailand
│   │   ├── Merker.tsx             # Flagg (NO, DK, NL, TH, CN, VN) og flyselskap-merker
│   │   └── DatoSimulator.tsx
│   ├── data.ts                    # Thailand: destinasjoner, utgifter, huskeliste (+ delte typer)
│   ├── App.tsx · main.tsx · index.css
├── LEARNINGS.md                   # Hva som funker / ikke funker, rutiner og fallgruver
├── index.html · package.json · tailwind.config.js · vite.config.ts
```

### Legge til eller endre en tur

1. Lag `src/turer/<navn>.ts` som eksporterer et `Tur`-objekt (se `vietnam.ts` som mal). Fyll inn `reisedatoer`, `destinasjoner`, `tidslinje`, `kart`, `utgifter`, `huskeliste`, `faner` og `simulatorValg`.
2. Legg turen til i `TURER` i `src/turer/index.ts`. Bryteren oppdateres av seg selv.
3. Nye flyplasser: legg IATA-koden i `src/lib/land.ts`, og et nytt land som flagg i `Merker.tsx`.
4. Når Vietnam-flyene og hotellene er booket: oppdater `vietnam.ts` (`MANGLER_VN`, `manglePaths`, `hotell`, `UTGIFTER_VN`, `HUSKELISTE_VN`) og fjern «MANGLER»-tekstene.

---

## Designsystem

| Token | Verdi | Bruk |
| --- | --- | --- |
| Bakgrunn | `#080b10` | Sidebunn |
| Gull | `amber-400` | Byer, primær aksent |
| Hav | `sky-400` | Kyst / Shanghai |
| Jungel | `emerald-400` | Phuket |
| Fiolett | `violet-400` | Avreise, hjemreise, transitt |
| Rosa | `pink-400` | «Ikke bestilt ennå» |
| Primær tekst | `white` | Overskrifter |
| Sekundær tekst | `slate-400/500` | Brødtekst, etiketter |

```css
.glass {
  backdrop-filter: blur(16px);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
}
```

Typografi: overskrifter i DM Sans (600/700), brødtekst i Inter (400/500), tall med `tabular-nums`.

---

## Tilgjengelighet og testing

Målet er WCAG 2.1 AA, verifisert med [axe-core](https://github.com/dequelabs/axe-core) via Playwright (`scripts/wcag_audit.py`). Bryteren er en `radiogroup`, og fanene bruker `tablist`/`tab`/`tabpanel`.

Scriptene i `scripts/` krever en kjørende server (`npm run preview`, port 4173) og Python med Playwright. Testene ble skrevet for Thailand, så sett `min-ferie-tur` til `thailand` i localStorage eller åpne siden med `?tur=thailand`, ellers får de Vietnam som standard:

```bash
python scripts/wcag_audit.py      # tilgjengelighet
python scripts/playwright_tests.py # innhold og interaksjon
python scripts/verify_map.py       # kartet
```

---

## Lisens

Privat prosjekt — ikke lisensiert for offentlig bruk.

*Bygget med React, Framer Motion og Tailwind CSS*

## Bestillingsreferanser (Vietnam)

Repoet er offentlig, så bestillingskoder (KLM-/Hotels.com-referanser) ligger **ikke** i koden. De står i `src/turer/vietnam.privat.ts` (gitignored, `*.privat.ts`) og vises i kortet «Bestillingsreferanser» nederst på forsiden bare når filen finnes lokalt. På GitHub Pages bygges siden uten filen, og kortet er skjult. Filen har formen `export const REFERANSER: Referanse[] = [{ etikett, kode }]`.
