import { THAILAND } from './thailand'
import { VIETNAM } from './vietnam'
import type { Tur } from './types'

export type { Tur, TurId, FaneId } from './types'

/** Rekkefølgen her er rekkefølgen i bryteren. */
export const TURER: Tur[] = [THAILAND, VIETNAM]

export function hentTur(id: string | null | undefined): Tur | undefined {
  return TURER.find((t) => t.id === id)
}

/** Første tur som ikke er over ennå — ellers den siste. Brukes når ingen tur er valgt. */
export function standardTur(nå: Date = new Date()): Tur {
  const iDag = new Date(nå.getFullYear(), nå.getMonth(), nå.getDate()).getTime()
  const kommende = TURER.filter(
    (t) => new Date(`${t.reisedatoer.hjemkomstDato}T00:00:00`).getTime() >= iDag,
  )
  return kommende[0] ?? TURER[TURER.length - 1]
}

