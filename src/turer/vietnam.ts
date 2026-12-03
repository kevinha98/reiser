import type { Destinasjon, Utgift, HuskelisteElement } from '../data'
import type { Aktivitet, FlygLeg, MangleLeg, ReiseEvent, Reisedatoer, Referanse, RuteStop, Tur } from './types'

// ─── Vietnam 2027 — Reisedata ────────────────────────────────────────────────
// Kilde: «Reiseplan Vietnam 2027.xlsx» (Hildes ferieplaner), hovedarket pr. 30. nov 2026.
// Arkivfanene i regnearket er bevisst ikke med.
// Bestillingskoder (PNR / Hotels.com-nummer) ligger IKKE her — repoet er offentlig.
// De leses fra den gitignorede filen vietnam.privat.ts og vises bare hvis den finnes lokalt.

const privat = import.meta.glob<{ REFERANSER: Referanse[] }>('./vietnam.privat.ts', { eager: true })
const REFERANSER_VN: Referanse[] = Object.values(privat)[0]?.REFERANSER ?? []

const REISEDATOER_VN: Reisedatoer = {
  avreiseDato: '2027-01-29',                // fredag — Hilde BGO → OSL
  avreiseTidspunkt: '2027-01-29T17:45:00',  // BGO → OSL (Hilde); Kevin er allerede i Oslo
  hjemkomstDato: '2027-02-14',              // søndag — OSL → BGO (Hilde)
  avreiseFly: 'BGO → OSL 29. jan kl. 17:45 · KLM OSL → AMS → PEK 30. jan kl. 12:35',
  reiselinje: 'BGO → OSL → AMS → PEK · Vung Tau · Ho Chi Minh City · Long Hai · Shanghai → AMS → OSL → BGO',
  hjemkomstFly: 'PVG → AMS → OSL 13. feb kl. 11:10 → 22:40 · OSL → BGO 14. feb',
  totaltNetter: 16,
}

// ─── Destinasjoner ───────────────────────────────────────────────────────────

const DESTINASJONER_VN: Destinasjon[] = [
  {
    id: 'beijing',
    navn: 'Beijing',
    periode: '31. jan – 1. feb',
    datoFra: '2027-01-31',
    datoTil: '2027-02-01',
    netter: 1,
    hotell: 'ManXin Qianmen Courtyard Hotel',
    hotellLink: 'https://www.google.com/maps/search/?api=1&query=ManXin+Qianmen+Courtyard+Hotel+120+Dajiang+Hutong%2C+Qianmen+East+Street%2C+Beijing',
    farge: 'ocean',
    emoji: '🏯',
    beskrivelse: 'Mutianyu-delen av Den kinesiske mur og peking-and i hutongene ved Qianmen',
  },
  {
    id: 'vung-tau',
    navn: 'Vung Tau',
    periode: '1.–4. feb',
    datoFra: '2027-02-01',
    datoTil: '2027-02-04',
    netter: 3,
    hotell: 'Vias Hotel Vung Tau',
    hotellLink: 'https://www.google.com/maps/search/?api=1&query=Vias+Hotel+Vung+Tau+179+Thuy+Van+%28Back+Beach%29%2C+Vung+Tau%2C+Vietnam',
    farge: 'jungle',
    emoji: '🏖️',
    beskrivelse: 'Strand, Kristus-statuen, fyret og sjømat — rolig og billig før Tet-rushet',
  },
  {
    id: 'hcm-1',
    navn: 'Ho Chi Minh City',
    periode: '4.–6. feb',
    datoFra: '2027-02-04',
    datoTil: '2027-02-06',
    netter: 2,
    hotell: 'Bay Hotel Ho Chi Minh',
    hotellLink: 'https://www.google.com/maps/search/?api=1&query=Bay+Hotel+Ho+Chi+Minh+7+Ngo+Van+Nam+Street%2C+District+1%2C+Ho+Chi+Minh-byen',
    farge: 'gold',
    emoji: '🎆',
    beskrivelse: 'Tet-markeder, blomstergaten Nguyen Hue og nyttårsfyrverkeri over Saigon-elva 5. feb',
  },
  {
    id: 'long-hai',
    navn: 'Long Hai',
    periode: '6.–9. feb',
    datoFra: '2027-02-06',
    datoTil: '2027-02-09',
    netter: 3,
    hotell: 'Vienna House by Wyndham Charm Long Hai',
    hotellLink: 'https://www.google.com/maps/search/?api=1&query=Vienna+House+by+Wyndham+Charm+Long+Hai+992+Vo+Thi+Sau%2C+Hai+Son+Ward%2C+Long+Hai%2C+Vietnam',
    farge: 'jungle',
    emoji: '🌴',
    beskrivelse: 'Strandresort med sjøutsikt — rolig på kysten mens mange steder i byen er stengt (Tet)',
  },
  {
    id: 'hcm-2',
    navn: 'Ho Chi Minh City',
    periode: '9.–12. feb',
    datoFra: '2027-02-09',
    datoTil: '2027-02-12',
    netter: 3,
    hotell: 'Liberty Central Saigon Citypoint',
    hotellLink: 'https://www.google.com/maps/search/?api=1&query=Liberty+Central+Saigon+Citypoint+59%E2%80%9361+Pasteur+Street%2C+District+1%2C+Ho+Chi+Minh-byen',
    farge: 'gold',
    emoji: '🛵',
    beskrivelse: 'Byen åpner igjen etter Tet: Ben Thanh-markedet, sentrum og Cu Chi-tunnelene eller Mekong',
  },
  {
    id: 'shanghai',
    navn: 'Shanghai',
    periode: '12.–13. feb',
    datoFra: '2027-02-12',
    datoTil: '2027-02-13',
    netter: 1,
    hotell: 'River House Near Peoples Square And The Bund',
    hotellLink: 'https://www.google.com/maps/search/?api=1&query=River+House+Near+Peoples+Square+And+The+Bund+933+South+Suzhou+Road%2C+Huangpu%2C+Shanghai',
    farge: 'ocean',
    emoji: '🌃',
    beskrivelse: 'Ettermiddag og kveld ved The Bund og Yu-hagen. Hjemflyet går 11:10, så dra senest kl. 07:00',
  },
  {
    id: 'oslo-hjem',
    navn: 'Oslo lufthavn',
    periode: '13.–14. feb',
    datoFra: '2027-02-13',
    datoTil: '2027-02-14',
    netter: 1,
    hotell: 'Hotell ved Oslo lufthavn — ikke booket ennå',
    farge: 'ocean',
    emoji: '🛬',
    beskrivelse: 'Landing 22:40, ute med bagasje ca. 23:30. Velg gratis avbestilling i tilfelle forsinkelse. Hilde flyr videre til Bergen 14. feb',
  },
]

// ─── Utgifter ────────────────────────────────────────────────────────────────

const HOTELL_BETALT = 'Betalt med Amex (Hotels.com)'

const UTGIFTER_VN: Utgift[] = [
  {
    id: 'hotell-beijing',
    kategori: 'overnatting',
    navn: 'ManXin Qianmen Courtyard Hotel · Beijing',
    totalt: 1295.56,
    perPerson: 647.78,
    betaltAv: 'Hilde',
    oppgjort: false,
    merknad: `${HOTELL_BETALT}. Refunderbart før 30. jan`,
    netter: 1,
    destinasjon: 'Beijing',
  },
  {
    id: 'hotell-vung-tau',
    kategori: 'overnatting',
    navn: 'Vias Hotel Vung Tau',
    totalt: 2969.07,
    perPerson: 1484.54,
    betaltAv: 'Hilde',
    oppgjort: false,
    merknad: `${HOTELL_BETALT}. Ikke refunderbart`,
    netter: 3,
    destinasjon: 'Vung Tau',
  },
  {
    id: 'hotell-hcm-1',
    kategori: 'overnatting',
    navn: 'Bay Hotel Ho Chi Minh',
    totalt: 1614.46,
    perPerson: 807.23,
    betaltAv: 'Hilde',
    oppgjort: false,
    merknad: `${HOTELL_BETALT}. Refunderbart før 21. jan`,
    netter: 2,
    destinasjon: 'Ho Chi Minh City',
  },
  {
    id: 'hotell-long-hai',
    kategori: 'overnatting',
    navn: 'Vienna House by Wyndham Charm Long Hai',
    totalt: 5572.43,
    perPerson: 2786.22,
    betaltAv: 'Hilde',
    oppgjort: false,
    merknad: `${HOTELL_BETALT}. Dyreste bestilling, refunderbart før 1. feb`,
    netter: 3,
    destinasjon: 'Long Hai',
  },
  {
    id: 'hotell-hcm-2',
    kategori: 'overnatting',
    navn: 'Liberty Central Saigon Citypoint',
    totalt: 1175.6,
    perPerson: 587.8,
    betaltAv: 'Hilde',
    oppgjort: false,
    merknad: `${HOTELL_BETALT}, etter 1 229 kr Hotels.com-cash. Ikke refunderbart`,
    netter: 3,
    destinasjon: 'Ho Chi Minh City',
  },
  {
    id: 'hotell-shanghai',
    kategori: 'overnatting',
    navn: 'River House Near Peoples Square And The Bund',
    totalt: 681.11,
    perPerson: 340.56,
    betaltAv: 'Hilde',
    oppgjort: false,
    merknad: `${HOTELL_BETALT}. Refunderbart før 10. feb`,
    netter: 1,
    destinasjon: 'Shanghai',
  },
  {
    id: 'fly-award',
    kategori: 'transport',
    navn: 'Fly OSL ⇄ Kina via AMS (KLM Business, bonusreise)',
    totalt: 2132,
    perPerson: 2132,
    betaltAv: 'Kevin',
    oppgjort: true,
    merknad: 'Skatter 1 232 + servicegebyr 900 kr, betalt med Amex 27. nov 2026 (+ bonuspoeng)',
  },
  {
    id: 'fly-bgo-osl',
    kategori: 'transport',
    navn: 'Fly BGO → OSL 29. jan (kun Hilde)',
    totalt: null,
    perPerson: null,
    betaltAv: null,
    oppgjort: false,
    merknad: 'Bestilt — pris ikke lagt inn ennå',
  },
  {
    id: 'fly-pkx-sgn',
    kategori: 'transport',
    navn: 'Fly Beijing Daxing → Ho Chi Minh City (VN517)',
    totalt: null,
    perPerson: null,
    betaltAv: null,
    oppgjort: false,
    merknad: 'IKKE BESTILT — 1. feb 08:30 → 12:40, separat billett. Dagens pris pr. 30. nov: ca. 2 359 kr pr. person med bagasje',
  },
  {
    id: 'fly-sgn-pvg',
    kategori: 'transport',
    navn: 'Fly Ho Chi Minh City → Shanghai (VN524)',
    totalt: null,
    perPerson: null,
    betaltAv: null,
    oppgjort: false,
    merknad: 'IKKE BESTILT — 12. feb 09:20 → 14:15. Dagens pris pr. 30. nov: ca. 5 644 kr pr. person. Billigere tidligfly 04:30 → 09:20 (China Eastern) til ca. 2 320 kr, men krever utsjekk midt på natten',
  },
  {
    id: 'fly-osl-bgo',
    kategori: 'transport',
    navn: 'Fly OSL → BGO 14. feb (kun Hilde)',
    totalt: null,
    perPerson: null,
    betaltAv: null,
    oppgjort: false,
    merknad: 'IKKE BESTILT — dagens pris pr. 30. nov: ca. 911 kr (SAS 11:35 → 12:35, med bagasje)',
  },
]

// ─── Huskeliste ──────────────────────────────────────────────────────────────

const HUSKELISTE_VN: HuskelisteElement[] = [
  // Snarest — fly
  { id: 'vn-fly-pkx-sgn', tekst: 'BESTILL VN517 Beijing Daxing → Ho Chi Minh City 1. feb (08:30 → 12:40). Separat billett: sjekk innsjekket bag, navn nøyaktig som i passet', kategori: 'Bestill snarest' },
  { id: 'vn-fly-sgn-pvg', tekst: 'BESTILL VN524 Ho Chi Minh City → Shanghai 12. feb (09:20 → 14:15). Reserve: China Southern CZ6078 13:10 → 18:20. Kinesiske turister reiser hjem etter Tet, så flyet kan fylles', kategori: 'Bestill snarest' },
  { id: 'vn-fly-bgo', tekst: 'BESTILL OSL → BGO søndag 14. feb (kun Hilde). Dato er fast, så billig å bestille tidlig', kategori: 'Bestill snarest' },
  { id: 'vn-hotell-oslo', tekst: 'Book hotell ved Oslo lufthavn 13.–14. feb med gratis avbestilling (landing 22:40, ute ca. 23:30). Hotell med shuttle eller gangavstand', kategori: 'Bestill snarest' },
  { id: 'vn-frister', tekst: 'Sjekk avbestillingsfrist og sett kalenderpåminnelse: ManXin (før 30. jan), Bay Hotel (før 21. jan), Vienna House (før 1. feb), River House (før 10. feb)', kategori: 'Bestill snarest' },
  { id: 'vn-smoking', tekst: 'Smoking til bryllup i mai: priser og råd. Alternativ i bagasjen: ca. 1 800–5 600 kr, men ikke planlegg henting 11. feb; butikken er stengt 2.–12. feb og åpner 13. feb. Planlegg bare hvis skredderen skriftlig bekrefter både ferdigstilling og et konkret hentevindu til tross for stengingen. Alternativ med sending: ca. 5 100–8 700 kr inkl. frakt, toll, MVA og Posten-gebyr. Ingen prøving i Saigon uansett, juster hos skredder i Bergen.', kategori: 'Bestill snarest' },

  // Transport — bestill i tide
  { id: 'vn-bil-lh', tekst: 'Bil Ho Chi Minh City → Long Hai 6. feb (ca. 2 t, ca. 500–750 kr + Tet-tillegg 20–50 %). Bestill innen ca. 1. januar, eller spør Vienna House om transfer', kategori: 'Transport' },
  { id: 'vn-bil-hcm', tekst: 'Bil Long Hai → Ho Chi Minh City 9. feb (ca. 2 t, + Tet-tillegg). Bestill innen ca. 1. januar og dra tidlig for å unngå kø etter Tet', kategori: 'Transport' },
  { id: 'vn-mur', tekst: 'Mur-tur med privatbil 31. jan: PEK → Mutianyu (ca. 1 t) → ManXin Qianmen, ca. 1 400–2 000 kr + 500–600 kr inngang/gondol. Bestill innen ca. 10. januar via GetYourGuide/Klook. Oppgi KL 897 (lander 09:55); sjekk at gondolen går i vinter', kategori: 'Transport' },
  { id: 'vn-bil-vt', tekst: 'Bil SGN → Vias Hotel Vung Tau 1. feb (ca. 2 t, ca. 500–750 kr). Bestill innen ca. 20. januar med flynummer VN517', kategori: 'Transport' },
  { id: 'vn-vt-hcm', tekst: 'Vung Tau → Ho Chi Minh City 4. feb: hurtigbåt til Bach Dang-kaia (ca. 2 t, ca. 370–440 kr) eller bil (ca. 500–750 kr). Bestill innen ca. 20. januar', kategori: 'Transport' },
  { id: 'vn-taxi-kvelden-for', tekst: 'Kvelden før: taxi Qianmen → Daxing 1. feb kl. 05:30 (via hotellet), taxi Liberty → SGN 12. feb kl. 06:30 (Grab), taxi River House → PVG T1 13. feb (dra senest kl. 07:00)', kategori: 'Transport' },
  { id: 'vn-grab', tekst: 'Last ned Grab (Vietnam) og Didi eller Apple Maps/Baidu (Kina). Søk på hotellnavnet — Vias og Vienna House har «Ho Chi Minh City» i adressen', kategori: 'Transport' },

  // Dokumenter
  { id: 'vn-pass', tekst: 'Pass gyldig til minst 31. juli 2027 for begge, og navnene stemmer med billettene', kategori: 'Dokumenter' },
  { id: 'vn-visum', tekst: 'Sjekk visum- og innreiseregler innen 20. januar: Kina (visumfritak 30 dager gjelder foreløpig til 31.12.2026 — sjekk forlengelse) og Vietnam (visumfritak 45 dager)', kategori: 'Dokumenter' },
  { id: 'vn-forsikring', tekst: 'Reiseforsikring innen 20. januar: sjekk avbestilling, forsinkelse og bagasje', kategori: 'Dokumenter' },
  { id: 'vn-offline', tekst: 'Lagre bekreftelser (PDF/skjermbilde) og hotelladresser på kinesisk/vietnamesisk offline', kategori: 'Dokumenter' },
  { id: 'vn-valuta', tekst: 'Kontanter i vietnamesiske dong (VND) fra minibank — ta ut og handle før Tet. Kina: sett opp Alipay/WeChat Pay med utenlandsk kort', kategori: 'Dokumenter' },
  { id: 'vn-checkin', tekst: 'Dagen før: online innsjekk KLM og sjekk setene', kategori: 'Dokumenter' },

  // Overnatting
  { id: 'vn-tet', tekst: 'Tet faller 6. feb 2027 (nyttårsaften 5. feb): mange butikker og restauranter er stengt 6.–8. feb. Bestill bord til nyttårsaften og spør Bay Hotel om obligatorisk galamiddag', kategori: 'Overnatting' },
  { id: 'vn-tidlig-innsjekk', tekst: 'Spør om tidlig innsjekk: Bay Hotel 4. feb og Liberty Central 9. feb. Lagre hotellets kinesiske navn, adresse og telefonnummer offline for ManXin (taxi finner ikke alltid fram i hutongen)', kategori: 'Overnatting' },

  // Helse
  { id: 'vn-vaksiner', tekst: 'Sjekke vaksinestatus (Hepatitt A/B, tyfus)', kategori: 'Helse' },
  { id: 'vn-reiseapotek', tekst: 'Reiseapotek pakket', kategori: 'Helse' },
  { id: 'vn-vann', tekst: 'Ikke drikk springvann i Kina eller Vietnam — kjøp flaskevann', kategori: 'Helse' },

  // Pakking
  { id: 'vn-klaer', tekst: 'Pakke klær: kaldt i Beijing og Shanghai i januar–februar, tropisk i Vietnam', kategori: 'Pakking' },
  { id: 'vn-adapter', tekst: 'Universaladapter (Vietnam: type A/C · Kina: type A/C/I, 220 V)', kategori: 'Pakking' },
  { id: 'vn-sim', tekst: 'Utenlandsk eSIM og VPN installert før avreise: Google, WhatsApp, Gmail og Instagram er blokkert i Kina. Vietnam har åpent nett og billig lokal eSIM', kategori: 'Pakking' },
  { id: 'vn-bagasje-vn', tekst: 'Sjekk bagasjekvoten på VN517 og VN524 (egne billetter, ofte 20–23 kg pr. person). KLM Business har 4 innsjekkede kolli', kategori: 'Pakking' },
  { id: 'vn-powerbank', tekst: 'Powerbank ladet (i håndbagasjen)', kategori: 'Pakking' },
  { id: 'vn-nodnummer', tekst: 'Utenriksdepartementets døgnåpne vakttelefon +47 23 95 30 00 (begge land). Nødnummer Kina 110/119/120, Vietnam 113/114/115', kategori: 'Pakking' },
]

// ─── Rutekart ────────────────────────────────────────────────────────────────

const STOPP_VN: RuteStop[] = [
  {
    id: 'pek',
    navn: 'Beijing',
    periodeKort: '31 jan – 1 feb',
    cx: 560,
    cy: 52,
    farge: '#a78bfa',
    labelSide: 'left',
    iata: 'PEK',
    flyplass: 'Beijing Capital / Daxing (PKX)',
    besok: [
      {
        datoFra: '31. jan',
        datoTil: '1. feb',
        netter: 1,
        hotell: 'ManXin Qianmen Courtyard Hotel',
        hotellUrl: 'https://www.google.com/maps/search/?api=1&query=ManXin+Qianmen+Courtyard+Hotel+120+Dajiang+Hutong%2C+Qianmen+East+Street%2C+Beijing',
        ankomst: 'KL 897 · AMS → PEK · kl. 09:55 (+1)',
        avgang: 'MANGLER: VN517 · PKX → SGN · 1. feb kl. 08:30',
      },
    ],
    beskrivelse: 'Mur-tur (Mutianyu) og peking-and i hutongene ved Qianmen. Taxi til Daxing ca. kl. 05:30',
  },
  {
    id: 'vtu',
    navn: 'Vung Tau',
    periodeKort: '1–4 feb',
    cx: 510,
    cy: 462,
    farge: '#34d399',
    labelSide: 'right',
    iata: 'SGN',
    flyplass: 'Tan Son Nhat (SGN) · ca. 2 t med bil',
    besok: [
      {
        datoFra: '1. feb',
        datoTil: '4. feb',
        netter: 3,
        hotell: 'Vias Hotel Vung Tau',
        hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Vias+Hotel+Vung+Tau+179+Thuy+Van+%28Back+Beach%29%2C+Vung+Tau%2C+Vietnam',
        ankomst: 'MANGLER: bil SGN → Vung Tau (ca. 2 t)',
        avgang: 'MANGLER: hurtigbåt eller bil til Ho Chi Minh City',
      },
    ],
    beskrivelse: 'Strand, Kristus-statuen, fyret og sjømat — rolig og billig før Tet-rushet',
  },
  {
    id: 'sgn',
    navn: 'Ho Chi Minh City',
    periodeKort: '4–6 og 9–12 feb',
    cx: 468,
    cy: 428,
    farge: '#f59e0b',
    labelSide: 'left',
    iata: 'SGN',
    flyplass: 'Tan Son Nhat International Airport',
    besok: [
      {
        datoFra: '4. feb',
        datoTil: '6. feb',
        netter: 2,
        hotell: 'Bay Hotel Ho Chi Minh',
        hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Bay+Hotel+Ho+Chi+Minh+7+Ngo+Van+Nam+Street%2C+District+1%2C+Ho+Chi+Minh-byen',
        ankomst: 'MANGLER: hurtigbåt eller bil fra Vung Tau',
        avgang: 'MANGLER: bil til Long Hai',
      },
      {
        datoFra: '9. feb',
        datoTil: '12. feb',
        netter: 3,
        hotell: 'Liberty Central Saigon Citypoint',
        hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Liberty+Central+Saigon+Citypoint+59%E2%80%9361+Pasteur+Street%2C+District+1%2C+Ho+Chi+Minh-byen',
        ankomst: 'MANGLER: bil fra Long Hai (ca. 2 t)',
        avgang: 'MANGLER: VN524 · SGN → PVG · 12. feb kl. 09:20',
      },
    ],
    beskrivelse: 'Tet-feiring med fyrverkeri 5. feb, og en rolig byuke etterpå',
  },
  {
    id: 'lh',
    navn: 'Long Hai',
    periodeKort: '6–9 feb',
    cx: 545,
    cy: 430,
    farge: '#2dd4bf',
    labelSide: 'right',
    iata: 'SGN',
    flyplass: 'Tan Son Nhat (SGN) · ca. 2 t med bil',
    besok: [
      {
        datoFra: '6. feb',
        datoTil: '9. feb',
        netter: 3,
        hotell: 'Vienna House by Wyndham Charm Long Hai',
        hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Vienna+House+by+Wyndham+Charm+Long+Hai+992+Vo+Thi+Sau%2C+Hai+Son+Ward%2C+Long+Hai%2C+Vietnam',
        ankomst: 'MANGLER: bil fra Ho Chi Minh City (ca. 2 t)',
        avgang: 'MANGLER: bil tilbake til Ho Chi Minh City',
      },
    ],
    beskrivelse: 'Strandresort på nyttårsdagen og to rolige dager mens byen er stengt',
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
        hotell: 'River House Near Peoples Square And The Bund',
        hotellUrl: 'https://www.google.com/maps/search/?api=1&query=River+House+Near+Peoples+Square+And+The+Bund+933+South+Suzhou+Road%2C+Huangpu%2C+Shanghai',
        ankomst: 'MANGLER: VN524 · SGN → PVG · kl. 14:15',
        avgang: 'KL 896 · PVG → AMS · kl. 11:10 · Terminal 1 (dra senest kl. 07:00)',
      },
    ],
    beskrivelse: 'Kveld ved The Bund og Yu-hagen, så tidlig til flyplassen',
  },
]

// Skjematisk omriss av Vietnam (ikke geografisk nøyaktig).
const VIETNAM_PATH =
  'M 430,110 C 450,105 480,112 490,125 C 480,145 455,150 455,170 C 455,195 480,205 495,225 C 510,250 520,275 520,300 C 520,330 510,355 495,380 C 485,400 480,425 470,440 C 458,452 440,450 432,438 C 428,425 440,410 448,395 C 458,375 468,350 465,325 C 462,300 450,280 440,255 C 430,230 420,205 418,180 C 416,155 415,130 430,110 Z'

// ─── Flyvninger ──────────────────────────────────────────────────────────────

const UTREISE_VN: FlygLeg[] = [
  { iata: 'BGO', by: 'Bergen Flesland', avgang: '17:45 (fre 29. jan)', info: 'Kun Hilde · Kevin er allerede i Oslo' },
  { iata: 'OSL', by: 'Oslo Gardermoen', ankomst: '18:40', avgang: '12:35 (lør 30. jan)', fly: 'KL 1200', flyselskap: 'KLM', klasse: 'Business', opphold: 'Natt i Oslo', info: 'Sjekk inn 4 kolli' },
  { iata: 'AMS', by: 'Amsterdam', ankomst: '14:30', avgang: '15:55', fly: 'KL 897', flyselskap: 'KLM', klasse: 'Business', opphold: '1t 25m', info: 'Samme billett · bruk Fast Track · langdistanse til Beijing 11t' },
  { iata: 'PEK', by: 'Beijing', ankomst: '09:55 (+1)' },
]

const HJEMREISE_VN: FlygLeg[] = [
  { iata: 'PVG', by: 'Shanghai Pudong', avgang: '11:10', fly: 'KL 896', flyselskap: 'KLM', klasse: 'Business', info: 'Terminal 1 · møt opp ca. 08:10 · langdistanse 14t 15m' },
  { iata: 'AMS', by: 'Amsterdam', ankomst: '18:25', avgang: '20:55', fly: 'KL 1207', flyselskap: 'KLM', klasse: 'Business', opphold: '2t 30m' },
  { iata: 'OSL', by: 'Oslo Gardermoen', ankomst: '22:40', opphold: 'Natt på hotell (ikke booket)', info: 'Ute med bagasje ca. 23:30' },
  { iata: 'BGO', by: 'Bergen Flesland', ankomst: 'Søn 14. feb', info: 'Kun Hilde · OSL → BGO ikke bestilt' },
]

const MANGLER_VN: MangleLeg[] = [
  { fra: 'PKX', til: 'SGN', dato: '1. feb', merknad: 'VN517 (Vietnam Airlines) 08:30 → 12:40, direkte. Egen billett: ca. 2 359 kr pr. person (30. nov). Alternativer: VJ5019 PKX → SGN 31. jan, CA903 PEK → SGN 31. jan' },
  { fra: 'SGN', til: 'PVG', dato: '12. feb', merknad: 'VN524 (Vietnam Airlines) 09:20 → 14:15: ca. 5 644 kr pr. person (30. nov). Billigere: China Eastern 04:30 → 09:20 ca. 2 320 kr. Reserve: CZ6078 13:10 → 18:20. Taxi til SGN ca. 06:30' },
  { fra: 'OSL', til: 'BGO', dato: '14. feb', merknad: 'Kun Hilde. SAS 11:35 → 12:35 ca. 911 kr (30. nov)' },
]

// ─── Reiseplan ───────────────────────────────────────────────────────────────

const GRAA = '#94a3b8'
const TEAL = '#2dd4bf'
const GULL = '#f59e0b'
const RODT = '#f87171'
const LILLA = '#a78bfa'

function bil(navn: string, detaljer: string[], farge: string = TEAL): Aktivitet {
  return { type: 'tur', navn, farge, detaljer }
}

const TIDSLINJE_VN: ReiseEvent[] = [
  {
    dato: 'Fre 29. jan',
    isoDato: '2027-01-29',
    dagNr: 1,
    tittel: 'Bergen → Oslo',
    undertittel: 'Hilde flyr BGO 17:45 → OSL 18:40 · Kevin er allerede i Oslo · natt i Oslo (avklar)',
    type: 'avreise',
    farge: 'violet',
  },
  {
    dato: 'Lør 30. jan',
    isoDato: '2027-01-30',
    dagNr: 2,
    tittel: 'Oslo → Beijing',
    undertittel: 'KLM Business via Amsterdam · natt på fly',
    type: 'fly',
    farge: 'violet',
    aktiviteter: [
      {
        type: 'fly',
        navn: 'KL 1200 → KL 897',
        farge: LILLA,
        detaljer: ['OSL 12:35 → AMS 14:30 · bytte 1 t 25 m (Fast Track)', 'AMS 15:55 → PEK 09:55 neste dag · 4 innsjekkede kolli'],
      },
    ],
  },
  {
    dato: 'Søn 31. jan',
    isoDato: '2027-01-31',
    dagNr: 3,
    tittel: 'Beijing',
    undertittel: 'ManXin Qianmen Courtyard Hotel · innsjekk fra kl. 14:00',
    hotellUrl: 'https://www.google.com/maps/search/?api=1&query=ManXin+Qianmen+Courtyard+Hotel+120+Dajiang+Hutong%2C+Qianmen+East+Street%2C+Beijing',
    type: 'hotell',
    farge: 'ocean',
    aktiviteter: [
      {
        type: 'dagstur',
        navn: 'Den kinesiske mur (Mutianyu)',
        farge: RODT,
        detaljer: [
          'Landing 09:55, ute ca. kl. 11:15. Mur-tur ca. 12:30–15:30 med privatbil som venter',
          'MANGLER: bestill privatbil med sjåfør (ca. 1 400–2 000 kr + 500–600 kr inngang/gondol)',
        ],
      },
      {
        type: 'restaurant',
        navn: 'Kveld i hutongene · Peking-and',
        farge: GULL,
        detaljer: ['Qianmen-området med hutonger og peking-and', 'Taxi finner ikke alltid fram i hutongen — ha hotellets kinesiske navn og adresse offline'],
      },
    ],
  },
  {
    dato: 'Man 1. feb',
    isoDato: '2027-02-01',
    dagNr: 4,
    tittel: 'Beijing → Vung Tau',
    undertittel: 'Vias Hotel Vung Tau · innsjekk 15:00',
    hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Vias+Hotel+Vung+Tau+179+Thuy+Van+%28Back+Beach%29%2C+Vung+Tau%2C+Vietnam',
    type: 'hotell',
    farge: 'jungle',
    aktiviteter: [
      bil('Taxi Qianmen → Daxing (PKX)', ['Dra ca. kl. 05:30 — be hotellet bestille kvelden før (ca. 200 kr, ca. 50 min)'], GRAA),
      {
        type: 'fly',
        navn: 'VN517 · PKX → SGN',
        farge: LILLA,
        detaljer: ['08:30 → 12:40, direkte, egen billett (Vietnam Airlines)', 'MANGLER: bestilles separat — se «Mangler»'],
      },
      bil('Bil SGN → Vung Tau', ['Ca. 2 t, ca. 500–750 kr — framme ca. kl. 15:30–16:00', 'MANGLER: bestill bil med flynummer VN517']),
    ],
  },
  {
    dato: 'Tir 2. feb',
    isoDato: '2027-02-02',
    dagNr: 5,
    tittel: 'Vung Tau',
    undertittel: 'Vias Hotel Vung Tau',
    type: 'dag',
    farge: 'jungle',
    aktiviteter: [{ type: 'hvile', navn: 'Strand og Kristus-statuen', farge: TEAL, detaljer: ['Før Tet-rushet — rolig og billig'] }],
  },
  {
    dato: 'Ons 3. feb',
    isoDato: '2027-02-03',
    dagNr: 6,
    tittel: 'Vung Tau',
    undertittel: 'Vias Hotel Vung Tau',
    type: 'dag',
    farge: 'jungle',
    aktiviteter: [{ type: 'restaurant', navn: 'Fyret og sjømat', farge: GULL, detaljer: ['Siste dag før Tet-rushet'] }],
  },
  {
    dato: 'Tor 4. feb',
    isoDato: '2027-02-04',
    dagNr: 7,
    tittel: 'Vung Tau → Ho Chi Minh City',
    undertittel: 'Bay Hotel Ho Chi Minh · innsjekk 14:00 (spør om tidlig innsjekk)',
    hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Bay+Hotel+Ho+Chi+Minh+7+Ngo+Van+Nam+Street%2C+District+1%2C+Ho+Chi+Minh-byen',
    type: 'hotell',
    farge: 'gold',
    aktiviteter: [
      bil('Hurtigbåt eller bil', ['Hurtigbåt til Bach Dang-kaia ca. 2 t (370–440 kr) eller bil ca. 2–2,5 t (500–750 kr)', 'MANGLER: sjekk rutetider og kjøp billett på forhånd'], GULL),
      { type: 'shopping', navn: 'Tet-markeder og pynt', farge: GULL, detaljer: ['Byen pyntes til nyttår'] },
    ],
  },
  {
    dato: 'Fre 5. feb',
    isoDato: '2027-02-05',
    dagNr: 8,
    tittel: 'Nyttårsaften (Tet)',
    undertittel: 'Bay Hotel Ho Chi Minh',
    type: 'dag',
    farge: 'gold',
    aktiviteter: [
      {
        type: 'fest',
        navn: 'Nguyen Hue og fyrverkeri',
        farge: GULL,
        detaljer: ['Blomstergaten Nguyen Hue og fyrverkeri over Saigon-elva ved midnatt', 'Bestill bord i god tid, og sjekk om hotellet har galamiddag med tillegg'],
      },
    ],
  },
  {
    dato: 'Lør 6. feb',
    isoDato: '2027-02-06',
    dagNr: 9,
    tittel: 'Nyttårsdag → Long Hai',
    undertittel: 'Vienna House by Wyndham Charm Long Hai · innsjekk 15:00',
    hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Vienna+House+by+Wyndham+Charm+Long+Hai+992+Vo+Thi+Sau%2C+Hai+Son+Ward%2C+Long+Hai%2C+Vietnam',
    type: 'hotell',
    farge: 'jungle',
    aktiviteter: [
      bil('Bil Ho Chi Minh City → Long Hai', ['Ca. 2 t, ca. 500–750 kr + Tet-tillegg (20–50 %) — færre sjåfører på nyttårsdagen', 'MANGLER: bestill innen ca. 1. januar, eller spør Vienna House om transfer']),
      { type: 'hvile', navn: 'Rolig dag', farge: TEAL, detaljer: ['Tet — kinesisk nyttår er også 6. feb, så mange butikker og spisesteder er stengt'] },
    ],
  },
  {
    dato: 'Søn 7. feb',
    isoDato: '2027-02-07',
    dagNr: 10,
    tittel: 'Long Hai',
    undertittel: 'Vienna House by Wyndham Charm Long Hai',
    type: 'dag',
    farge: 'jungle',
    aktiviteter: [{ type: 'hvile', navn: 'Strand og resort', farge: TEAL, detaljer: ['Rolig på kysten mens mange steder i byen er stengt (Tet)'] }],
  },
  {
    dato: 'Man 8. feb',
    isoDato: '2027-02-08',
    dagNr: 11,
    tittel: 'Long Hai',
    undertittel: 'Vienna House by Wyndham Charm Long Hai',
    type: 'dag',
    farge: 'jungle',
    aktiviteter: [{ type: 'hvile', navn: 'Strand · pakk til retur', farge: TEAL, detaljer: ['Mange steder er fortsatt stengt (Tet). Pakk til retur 9. feb'] }],
  },
  {
    dato: 'Tir 9. feb',
    isoDato: '2027-02-09',
    dagNr: 12,
    tittel: 'Long Hai → Ho Chi Minh City',
    undertittel: 'Liberty Central Saigon Citypoint · innsjekk 14:00 (spør om tidlig innsjekk)',
    hotellUrl: 'https://www.google.com/maps/search/?api=1&query=Liberty+Central+Saigon+Citypoint+59%E2%80%9361+Pasteur+Street%2C+District+1%2C+Ho+Chi+Minh-byen',
    type: 'hotell',
    farge: 'gold',
    aktiviteter: [
      bil('Bil Long Hai → Ho Chi Minh City', ['Ca. 2 t, ca. 500–750 kr + Tet-tillegg — dra tidlig for å unngå kø etter Tet', 'MANGLER: bestill innen ca. 1. januar'], GULL),
    ],
  },
  {
    dato: 'Ons 10. feb',
    isoDato: '2027-02-10',
    dagNr: 13,
    tittel: 'Ho Chi Minh City',
    undertittel: 'Liberty Central Saigon Citypoint',
    type: 'dag',
    farge: 'gold',
    aktiviteter: [{ type: 'shopping', navn: 'Ben Thanh og sentrum', farge: GULL, detaljer: ['Byen åpner igjen etter Tet'] }],
  },
  {
    dato: 'Tor 11. feb',
    isoDato: '2027-02-11',
    dagNr: 14,
    tittel: 'Ho Chi Minh City',
    undertittel: 'Liberty Central Saigon Citypoint',
    type: 'dag',
    farge: 'gold',
    aktiviteter: [{ type: 'dagstur', navn: 'Cu Chi-tunnelene eller Mekong', farge: TEAL, detaljer: ['Dagstur. Pakk til avreise 12. feb (taxi ca. kl. 06:30) og bestill Grab kvelden før'] }],
  },
  {
    dato: 'Fre 12. feb',
    isoDato: '2027-02-12',
    dagNr: 15,
    tittel: 'Ho Chi Minh City → Shanghai',
    undertittel: 'River House Near Peoples Square And The Bund · innsjekk 14:00',
    hotellUrl: 'https://www.google.com/maps/search/?api=1&query=River+House+Near+Peoples+Square+And+The+Bund+933+South+Suzhou+Road%2C+Huangpu%2C+Shanghai',
    type: 'fly',
    farge: 'ocean',
    aktiviteter: [
      bil('Taxi Liberty → SGN', ['Dra ca. kl. 06:30 (ca. 30 min, 60–100 kr) — terminal T2'], GRAA),
      {
        type: 'fly',
        navn: 'VN524 · SGN → PVG',
        farge: LILLA,
        detaljer: ['09:20 → 14:15, direkte, egen billett (Vietnam Airlines)', 'MANGLER: bestilles separat — se «Mangler»'],
      },
      { type: 'tur', navn: 'The Bund og Yu-hagen', farge: RODT, detaljer: ['Ettermiddag og kveld. Maglev + metro eller taxi fra PVG (45–60 min). Mange kinesere reiser hjem etter nyttår'] },
    ],
  },
  {
    dato: 'Lør 13. feb',
    isoDato: '2027-02-13',
    dagNr: 16,
    tittel: 'Shanghai → Oslo',
    undertittel: 'Dra til PVG T1 senest kl. 07:00 · natt på hotell ved Oslo lufthavn (ikke booket)',
    type: 'hjemkomst',
    farge: 'violet',
    aktiviteter: [
      {
        type: 'fly',
        navn: 'KL 896 → KL 1207',
        farge: LILLA,
        detaljer: ['PVG 11:10 → AMS 18:25 · bytte 2 t 30 m', 'AMS 20:55 → OSL 22:40 · ute med bagasje ca. 23:30'],
      },
    ],
  },
  {
    dato: 'Søn 14. feb',
    isoDato: '2027-02-14',
    dagNr: 17,
    tittel: 'Oslo → Bergen',
    undertittel: 'Hilde flyr hjem · MANGLER: OSL → BGO ikke bestilt (SAS 11:35 → 12:35 ca. 911 kr)',
    type: 'hjemkomst',
    farge: 'violet',
  },
]

export const VIETNAM: Tur = {
  id: 'vietnam',
  valgNavn: 'Vietnam',
  tittel: 'Vietnam 2027',
  datoBadge: '29. jan – 14. feb',
  badge: 'KLM Business',
  footer: 'Vietnam · 2027',
  reisedatoer: REISEDATOER_VN,
  destinasjoner: DESTINASJONER_VN,
  destinasjonerUndertittel: '7 stopp · 16 netter · alle hotell i Asia er betalt, 3 flyvninger mangler',
  tidslinje: TIDSLINJE_VN,
  tidslinjeUndertittel: '29. januar – 14. februar 2027',
  kart: {
    heading: 'Gjennom Vietnam',
    ariaLabel: 'Interaktivt kart over Vietnam-reiserute via Kina',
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
    legende: 'KLM Business OSL ⇄ Kina (KL 897 / KL 896)',
    utreiseTittel: 'Utreise · Fredag 29. jan',
    hjemreiseTittel: 'Hjemreise · Lørdag 13. feb',
    utreise: UTREISE_VN,
    hjemreise: HJEMREISE_VN,
    mangler: MANGLER_VN,
  },
  utgifter: UTGIFTER_VN,
  budsjettNotat: 'Hotellene er betalt med Amex (Hotels.com) pr. 30. november 2026 — 13 308 kr totalt, hvorav 4 145 kr ikke er refunderbart. Flyvningene som mangler er ikke med i summen',
  huskeliste: HUSKELISTE_VN,
  referanser: REFERANSER_VN,
  faner: ['forside', 'budsjett', 'huskeliste'],
  simulatorValg: [
    { etikett: 'Nå (ekte)', dato: null },
    { etikett: 'Før (20. jan)', dato: '2027-01-20' },
    { etikett: 'Avreise (29. jan)', dato: '2027-01-29' },
    { etikett: 'Beijing (31. jan)', dato: '2027-01-31' },
    { etikett: 'Tet (6. feb)', dato: '2027-02-06' },
    { etikett: 'Siste dag (14. feb)', dato: '2027-02-14' },
    { etikett: 'Hjemme (16. feb)', dato: '2027-02-16' },
  ],
}
