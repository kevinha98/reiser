import type { Destinasjon, Utgift, HuskelisteElement } from '../data'

export type TurId = 'thailand' | 'vietnam'
export type FaneId = 'forside' | 'lounger' | 'budsjett' | 'huskeliste'

export interface Reisedatoer {
  avreiseDato: string        // ISO-dato for avreisedagen
  avreiseTidspunkt: string   // ISO-datotid (lokal tid) for første avgang — brukes av nedtellingen
  hjemkomstDato: string      // ISO-dato for siste reisedag
  avreiseFly: string         // utreisen (brukes i «Før avreise»-kortet)
  reiselinje: string         // hele reisen, vist under tittelen i headeren
  hjemkomstFly: string
  totaltNetter: number
}

// ─── Reiseplan (tidslinje) ───────────────────────────────────────────────────

export interface Aktivitet {
  type: 'skredder' | 'muaythai' | 'dagstur' | 'restaurant' | 'shopping' | 'hvile' | 'fly' | 'tur' | 'fest'
  navn: string
  detaljer: string[]
  bookingUrl?: string
  lenkeTekst?: string     // standard er «Book →»
  farge: string
}

export interface ReiseEvent {
  dato: string
  isoDato: string
  dagNr?: number          // utelates for hendelser som spenner over flere dager
  tittel: string
  undertittel?: string
  hotellUrl?: string
  type: 'fly' | 'hotell' | 'avreise' | 'hjemkomst' | 'dag'
  farge: 'gold' | 'ocean' | 'jungle' | 'violet'
  aktiviteter?: Aktivitet[]
}

// ─── Rutekart ────────────────────────────────────────────────────────────────

export interface Besok {
  datoFra: string
  datoTil: string
  netter: number
  hotell: string
  hotellUrl?: string      // utelates når hotellet ikke er booket
  ankomst: string
  avgang: string
}

export interface RuteStop {
  id: string
  navn: string
  periodeKort: string
  cx: number
  cy: number
  farge: string
  labelSide: 'right' | 'left'
  iata: string
  flyplass: string
  besok: Besok[]
  beskrivelse: string
}

export interface FlygLeg {
  iata: string
  by: string
  ankomst?: string
  avgang?: string
  fly?: string
  flyselskap?: string
  klasse?: string
  opphold?: string
  seter?: string
  info?: string           // nøytral info-merkelapp (f.eks. langdistanse)
}

/** En flyvning som ikke er bestilt ennå — vises som stiplet rute og «mangler»-merkelapp. */
export interface MangleLeg {
  fra: string
  til: string
  dato: string
  merknad: string
}

export interface KartData {
  heading: string           // «Gjennom Thailand»
  ariaLabel: string
  stopp: RuteStop[]
  landPath: string          // omriss av hovedlandet
  landFill?: string
  hav: { x: number; y: number; tekst: string }[]
  /** Europa-kjeden øverst til venstre: punkter + stiplet linje + etikett under siste punkt. */
  europa: { iata: string; cx: number; cy: number; labelDx?: number; labelDy?: number }[]
  europaPath: string
  europaEtikett: string
  flyPath: string           // AMS → første stopp (langdistanse)
  flyEtikett: { x: number; y: number }
  rutePath?: string         // bestilt rute mellom stoppene i landet
  /** Stiplede «ikke bestilt»-ruter (kun Vietnam). */
  manglePaths?: string[]
  mangleEtikett?: { x: number; y: number; tekst: string }
  returPath: string
  returEtikett: { x: number; y: number; tekst: string }
  legende: string           // «Business Class (KL 0843 / KL 0844)»
  utreiseTittel: string
  hjemreiseTittel: string
  utreiseLukket?: boolean   // start utreisekortet sammenfoldet (turen er ferdig)
  utreiseSammendrag?: string
  utreise: FlygLeg[]
  hjemreise: FlygLeg[]
  mangler?: MangleLeg[]
}

/** Bestillingsreferanse. Leses kun fra en gitignored lokal fil — vises aldri i det offentlige bygget. */
export interface Referanse {
  etikett: string
  kode: string
}

// ─── Hele turen ──────────────────────────────────────────────────────────────

export interface Tur {
  id: TurId
  /** Knappetekst i bryteren */
  valgNavn: string
  tittel: string            // «Thailand 2026»
  datoBadge: string         // «11. aug – 2. sep»
  badge: string             // «Business Class»
  footer: string
  reisedatoer: Reisedatoer
  destinasjoner: Destinasjon[]
  destinasjonerUndertittel: string
  tidslinje: ReiseEvent[]
  tidslinjeUndertittel: string
  kart: KartData
  utgifter: Utgift[]
  budsjettNotat: string
  huskeliste: HuskelisteElement[]
  faner: FaneId[]
  /** Bestillingsreferanser (kun lokalt). Tom/utelatt → kortet skjules. */
  referanser?: Referanse[]
  simulatorValg: { etikett: string; dato: string | null }[]
}
