import type { Destinasjon, Utgift, HuskelisteElement } from '../data'
import type { FlygLeg, MangleLeg, ReiseEvent, Reisedatoer, RuteStop, Tur } from './types'

// ─── Vietnam 2027 — Reisedata ────────────────────────────────────────────────
// Kilde: KLM/SAS e-billett (utstedt 27. nov 2026, SAS Sky Award-bonus).
// Billetten dekker KUN OSL ⇄ Kina via Amsterdam. Flyvningene Beijing → Ho Chi Minh City
// og Vietnam → Shanghai er IKKE bestilt (egne billetter). Hotell og rute i Vietnam er ikke
// planlagt ennå — fyll inn her når det er bestemt (se «MANGLER» under).


const REISEDATOER_VN: Reisedatoer = {
  avreiseDato: '2027-01-30',                // lørdag
  avreiseTidspunkt: '2027-01-30T12:35:00',  // KL 1200 OSL → AMS, lokal tid
  hjemkomstDato: '2027-02-13',              // lørdag
  avreiseFly: 'OSL → AMS → PEK • 30. jan kl. 12:35 → 31. jan kl. 09:55',
  reiselinje: 'OSL → PEK • 30. jan kl. 12:35 · hjemreise 13. feb',
  hjemkomstFly: 'PVG → AMS → OSL • 13. feb kl. 11:10 → kl. 22:40',
  totaltNetter: 14,
}

// MANGLER: dato, hotell og rute i Vietnam er ikke bestemt. Ho Chi Minh City er første stopp;
// Shanghai-natten 12. feb er nødvendig fordi KL 896 går 11:10 neste morgen.
const DESTINASJONER_VN: Destinasjon[] = [
  {
    id: 'vietnam',
    navn: 'Ho Chi Minh City',
    periode: '31. jan – 12. feb',
    datoFra: '2027-01-31',
    datoTil: '2027-02-12',
    netter: 12,
    hotell: 'Ikke booket ennå',
    farge: 'gold',
    emoji: '🛵',
    beskrivelse: 'Første stopp i Vietnam — resten av ruten er ikke planlagt ennå',
  },
  {
    id: 'shanghai',
    navn: 'Shanghai',
    periode: '12.–13. feb',
    datoFra: '2027-02-12',
    datoTil: '2027-02-13',
    netter: 1,
    hotell: 'Ikke booket ennå',
    farge: 'ocean',
    emoji: '🌃',
    beskrivelse: 'Overnatting NØDVENDIG: hjemflyet går kl. 11:10 og ingen fly fra Vietnam rekker det samme morgen. Bo nær Pudong flyplass.',
  },
]

const UTGIFTER_VN: Utgift[] = [
  {
    id: 'fly-award',
    kategori: 'transport',
    navn: 'Fly OSL ⇄ Kina via AMS (KLM, SAS-bonus)',
    totalt: 2132,
    perPerson: 2132,
    betaltAv: 'Kevin',
    oppgjort: true,
    merknad: 'Skatter 1 232 + servicegebyr 900 kr, betalt med Amex 27. nov 2026 (+ bonuspoeng)',
  },
  {
    id: 'fly-pek-sgn',
    kategori: 'transport',
    navn: 'Fly Beijing → Ho Chi Minh City',
    totalt: null,
    perPerson: null,
    betaltAv: null,
    oppgjort: false,
    merknad: 'IKKE BESTILT — separat billett 31. jan',
  },
  {
    id: 'fly-vn-pvg',
    kategori: 'transport',
    navn: 'Fly Vietnam → Shanghai',
    totalt: null,
    perPerson: null,
    betaltAv: null,
    oppgjort: false,
    merknad: 'IKKE BESTILT — separat billett 12. feb (må lande før kveld)',
  },
]

const HUSKELISTE_VN: HuskelisteElement[] = [
  // Transport
  { id: 'vn-fly-oslo', tekst: 'Fly OSL → AMS → PEK og PVG → AMS → OSL bestilt (KLM)', kategori: 'Transport' },
  { id: 'vn-fly-pek-sgn', tekst: 'BESTILL fly Beijing → Ho Chi Minh City (31. jan) — egen billett', kategori: 'Transport' },
  { id: 'vn-fly-vn-pvg', tekst: 'BESTILL fly Vietnam → Shanghai (12. feb) — egen billett', kategori: 'Transport' },
  { id: 'vn-bagasje', tekst: 'Beijing 31. jan (landing 09:55) krever IKKE overnatting, men billettene er separate: du må innom passkontroll, hente bagasjen og sjekke inn på nytt. Velg fly til Ho Chi Minh City som går tidligst ca. 13:30, helst ettermiddag. Forsinkes KL 897, er det ikke beskyttet', kategori: 'Transport' },
  { id: 'vn-grab', tekst: 'Last ned Grab (taxi/mat) før avreise', kategori: 'Transport' },

  // Overnatting
  { id: 'vn-hotell', tekst: 'Book hotell i Vietnam (rute og datoer er ikke bestemt)', kategori: 'Overnatting' },
  { id: 'vn-hotell-pvg', tekst: 'Book hotell nær Pudong flyplass natten 12. feb (hjemfly kl. 11:10, innsjekk ca. 08:00). Ta flyet fra Vietnam som lander senest ca. 20:00', kategori: 'Overnatting' },
  { id: 'vn-tet', tekst: 'Tet (vietnamesisk nyttår) faller 6. feb 2027 — høysesong: bestill tidlig, og regn med at mange butikker og restauranter er stengt', kategori: 'Overnatting' },

  // Dokumenter
  { id: 'vn-pass', tekst: 'Pass gyldig (min. 6 mnd etter hjemkomst)', kategori: 'Dokumenter' },
  { id: 'vn-visum-vn', tekst: 'Sjekk visumregler Vietnam (visumfri opphold for norske — sjekk gjeldende varighet, ellers e-visum)', kategori: 'Dokumenter' },
  { id: 'vn-visum-kina', tekst: 'Sjekk Kina-regler for transitt i Beijing 31. jan og Shanghai 13. feb (visumfri transitt krever videre billett til et tredje land)', kategori: 'Dokumenter' },
  { id: 'vn-forsikring', tekst: 'Reiseforsikring tegnet', kategori: 'Dokumenter' },
  { id: 'vn-kopi-pass', tekst: 'Kopi av pass + forsikring + e-billett lagret digitalt', kategori: 'Dokumenter' },
  { id: 'vn-valuta', tekst: 'Kontanter i vietnamesiske dong (VND) — DNB-kort i minibank, unngå dyre vekslingskontorer', kategori: 'Dokumenter' },

  // Helse
  { id: 'vn-vaksiner', tekst: 'Sjekke vaksinestatus (Hepatitt A/B, tyfus)', kategori: 'Helse' },
  { id: 'vn-reiseapotek', tekst: 'Reiseapotek pakket', kategori: 'Helse' },
  { id: 'vn-solkrem', tekst: 'Solkrem + myggmiddel', kategori: 'Helse' },

  // Pakking
  { id: 'vn-klaer', tekst: 'Pakke klær: kaldt i Beijing/Shanghai i januar–februar, tropisk i Ho Chi Minh City', kategori: 'Pakking' },
  { id: 'vn-adapter', tekst: 'Strømadapter (Vietnam: type A/C/F · Kina: type A/C/I)', kategori: 'Pakking' },
  { id: 'vn-sim', tekst: 'eSIM for Vietnam (og Kina — merk at mange vestlige tjenester er blokkert i Kina)', kategori: 'Pakking' },
  { id: 'vn-powerbank', tekst: 'Powerbank ladet (i håndbagasjen)', kategori: 'Pakking' },
]

// ─── Rutekart ────────────────────────────────────────────────────────────────

const STOPP_VN: RuteStop[] = [
  {
    id: 'pek',
    navn: 'Beijing',
    periodeKort: 'transitt 31 jan',
    cx: 560,
    cy: 52,
    farge: '#a78bfa',
    labelSide: 'left',
    iata: 'PEK',
    flyplass: 'Beijing Capital International Airport',
    besok: [
      {
        datoFra: '31. jan',
        datoTil: '31. jan',
        netter: 0,
        hotell: 'Transitt — ingen overnatting',
        ankomst: 'KL 897 · AMS → PEK · kl. 09:55 (+1)',
        avgang: 'MANGLER: fly PEK → SGN (separat billett)',
      },
    ],
    beskrivelse: 'Transitt uten overnatting: landing 09:55, videre til Vietnam på egen billett, helst fly etter ca. 13:30',
  },
  {
    id: 'sgn',
    navn: 'Ho Chi Minh City',
    periodeKort: '31 jan – 12 feb',
    cx: 468,
    cy: 428,
    farge: '#f59e0b',
    labelSide: 'left',
    iata: 'SGN',
    flyplass: 'Tan Son Nhat International Airport',
    besok: [
      {
        datoFra: '31. jan',
        datoTil: '12. feb',
        netter: 12,
        hotell: 'Ikke booket ennå',
        ankomst: 'MANGLER: fly PEK → SGN · 31. jan',
        avgang: 'MANGLER: fly Vietnam → PVG · 12. feb',
      },
    ],
    beskrivelse: 'Første stopp i Vietnam — resten av ruten er ikke planlagt ennå',
  },
  {
    id: 'pvg',
    navn: 'Shanghai',
    periodeKort: '12–13 feb',
    cx: 640,
    cy: 175,
    farge: '#38bdf8',
    labelSide: 'left',
    iata: 'PVG',
    flyplass: 'Shanghai Pudong International Airport',
    besok: [
      {
        datoFra: '12. feb',
        datoTil: '13. feb',
        netter: 1,
        hotell: 'Ikke booket ennå',
        ankomst: 'MANGLER: fly Vietnam → PVG · 12. feb',
        avgang: 'KL 896 · PVG → AMS · kl. 11:10 · Terminal 1',
      },
    ],
    beskrivelse: 'Kort mellomlanding natten før hjemreisen',
  },
]

// Skjematisk omriss av Vietnam (ikke geografisk nøyaktig).
const VIETNAM_PATH =
  'M 430,110 C 450,105 480,112 490,125 C 480,145 455,150 455,170 C 455,195 480,205 495,225 C 510,250 520,275 520,300 C 520,330 510,355 495,380 C 485,400 480,425 470,440 C 458,452 440,450 432,438 C 428,425 440,410 448,395 C 458,375 468,350 465,325 C 462,300 450,280 440,255 C 430,230 420,205 418,180 C 416,155 415,130 430,110 Z'

// ─── Flyvninger (fra e-billetten) ────────────────────────────────────────────

const UTREISE_VN: FlygLeg[] = [
  { iata: 'OSL', by: 'Oslo Gardermoen', avgang: '12:35', fly: 'KL 1200', flyselskap: 'KLM', klasse: 'Bonus (O)' },
  { iata: 'AMS', by: 'Amsterdam', ankomst: '14:30', avgang: '15:55', fly: 'KL 897', flyselskap: 'KLM', klasse: 'Bonus (O)', opphold: '1t 25m', info: 'Kort bytte · langdistanse til Beijing 11t' },
  { iata: 'PEK', by: 'Beijing', ankomst: '09:55 (+1)' },
]

const HJEMREISE_VN: FlygLeg[] = [
  { iata: 'PVG', by: 'Shanghai Pudong', avgang: '11:10', fly: 'KL 896', flyselskap: 'KLM', klasse: 'Bonus (O)', info: 'Terminal 1 · langdistanse 14t 15m' },
  { iata: 'AMS', by: 'Amsterdam', ankomst: '18:25', avgang: '20:55', fly: 'KL 1207', flyselskap: 'KLM', klasse: 'Bonus (O)', opphold: '2t 30m' },
  { iata: 'OSL', by: 'Oslo Gardermoen', ankomst: '22:40' },
]

const MANGLER_VN: MangleLeg[] = [
  { fra: 'PEK', til: 'SGN', dato: '31. jan', merknad: 'Egen billett, ingen overnatting nødvendig. Passkontroll + bagasje inn/ut: velg avgang etter ca. 13:30' },
  { fra: 'Vietnam', til: 'PVG', dato: '12. feb', merknad: 'Egen billett. Overnatting i Shanghai er nødvendig: lande senest ca. 20:00 kvelden før KL 896 (11:10)' },
]

// ─── Reiseplan ───────────────────────────────────────────────────────────────

const TIDSLINJE_VN: ReiseEvent[] = [
  {
    dato: 'Lør 30. jan',
    isoDato: '2027-01-30',
    dagNr: 1,
    tittel: 'Avreise fra Oslo',
    undertittel: 'OSL → AMS → PEK · KL 1200 kl. 12:35 · KL 897 kl. 15:55',
    type: 'avreise',
    farge: 'violet',
  },
  {
    dato: 'Søn 31. jan',
    isoDato: '2027-01-31',
    dagNr: 2,
    tittel: 'Ankomst Beijing',
    undertittel: 'Landing kl. 09:55 · Ingen overnatting nødvendig · MANGLER: fly videre til Ho Chi Minh City, velg avgang etter ca. 13:30 (egen billett)',
    type: 'fly',
    farge: 'violet',
  },
  {
    dato: 'Søn 31. jan',
    isoDato: '2027-01-31',
    dagNr: 2,
    tittel: 'Ho Chi Minh City',
    undertittel: 'Hotell ikke booket ennå · første stopp i Vietnam',
    type: 'hotell',
    farge: 'gold',
  },
  {
    dato: 'Lør 6. feb',
    isoDato: '2027-02-06',
    dagNr: 8,
    tittel: 'Tet — vietnamesisk nyttår',
    undertittel: 'Høysesong: mange butikker og spisesteder er stengt, og transport er fullt. Bestill i god tid.',
    type: 'hotell',
    farge: 'gold',
  },
  {
    dato: 'Fre 12. feb',
    isoDato: '2027-02-12',
    dagNr: 14,
    tittel: 'Fly til Shanghai',
    undertittel: 'MANGLER: fly Vietnam → PVG (egen billett) · hotell ikke booket',
    type: 'fly',
    farge: 'ocean',
  },
  {
    dato: 'Lør 13. feb',
    isoDato: '2027-02-13',
    dagNr: 15,
    tittel: 'Hjemreise til Oslo',
    undertittel: 'PVG → AMS → OSL · KL 896 kl. 11:10 → KL 1207 kl. 20:55 · lander 22:40',
    type: 'hjemkomst',
    farge: 'violet',
  },
]

export const VIETNAM: Tur = {
  id: 'vietnam',
  valgNavn: 'Vietnam',
  tittel: 'Vietnam 2027',
  datoBadge: '30. jan – 13. feb',
  badge: 'SAS-bonus',
  footer: 'Vietnam · 2027',
  reisedatoer: REISEDATOER_VN,
  destinasjoner: DESTINASJONER_VN,
  destinasjonerUndertittel: '2 stopp · 13 netter på bakken · fly og hotell i Vietnam mangler',
  tidslinje: TIDSLINJE_VN,
  tidslinjeUndertittel: '30. januar – 13. februar 2027',
  kart: {
    heading: 'Gjennom Vietnam',
    ariaLabel: 'Interaktivt kart over Vietnam-reiserute',
    stopp: STOPP_VN,
    landPath: VIETNAM_PATH,
    hav: [
      { x: 590, y: 380, tekst: 'South China Sea' },
      { x: 380, y: 300, tekst: 'Gulf of Thailand' },
    ],
    europa: [
      { iata: 'OSL', cx: 22, cy: 12, labelDx: 8, labelDy: -2 },
      { iata: 'AMS', cx: 34, cy: 48, labelDx: 8, labelDy: 4 },
    ],
    europaPath: 'M 22,12 L 34,48',
    europaEtikett: '30. jan · KL 897',
    flyPath: 'M 34,48 Q 250,-30 560,52',
    flyEtikett: { x: 300, y: 18 },
    manglePaths: [
      'M 560,52 C 490,150 400,300 468,428',
      'M 468,428 C 500,420 600,400 620,300 C 630,250 640,210 640,175',
    ],
    mangleEtikett: { x: 438, y: 220, tekst: 'ikke bestilt' },
    returPath: 'M 640,175 Q 380,140 34,48',
    returEtikett: { x: 358, y: 116, tekst: 'retur 13. feb · KL 896' },
    legende: 'Bonusbillett OSL ⇄ Kina (KL 897 / KL 896)',
    utreiseTittel: 'Utreise · Lørdag 30. jan',
    hjemreiseTittel: 'Hjemreise · Lørdag 13. feb',
    utreise: UTREISE_VN,
    hjemreise: HJEMREISE_VN,
    mangler: MANGLER_VN,
  },
  utgifter: UTGIFTER_VN,
  budsjettNotat: 'Registrerte utgifter pr. 27. november 2026 (for 2027-turen)',
  huskeliste: HUSKELISTE_VN,
  faner: ['forside', 'budsjett', 'huskeliste'],
  simulatorValg: [
    { etikett: 'Nå (ekte)', dato: null },
    { etikett: 'Før (20. jan)', dato: '2027-01-20' },
    { etikett: 'Avreise (30. jan)', dato: '2027-01-30' },
    { etikett: 'Vietnam (5. feb)', dato: '2027-02-05' },
    { etikett: 'Tet (6. feb)', dato: '2027-02-06' },
    { etikett: 'Siste dag (13. feb)', dato: '2027-02-13' },
    { etikett: 'Hjemme (15. feb)', dato: '2027-02-15' },
  ],
}
