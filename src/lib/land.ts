export type LandKode = 'no' | 'dk' | 'nl' | 'th' | 'cn' | 'vn'

export const LAND_NAVN: Record<LandKode, string> = {
  no: 'Norge',
  dk: 'Danmark',
  nl: 'Nederland',
  th: 'Thailand',
  cn: 'Kina',
  vn: 'Vietnam',
}

const IATA_LAND: Record<string, LandKode> = {
  BGO: 'no',
  OSL: 'no',
  CPH: 'dk',
  AMS: 'nl',
  BKK: 'th',
  USM: 'th',
  HKT: 'th',
  PEK: 'cn',
  PVG: 'cn',
  SGN: 'vn',
}

export function landForIata(iata: string): LandKode | undefined {
  return IATA_LAND[iata]
}
