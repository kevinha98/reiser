import { useState } from 'react'
import type { ReactNode } from 'react'
import { TURER, hentTur, standardTur } from '../turer'
import type { Tur } from '../turer'
import { TurContext } from './tur-context'

const TUR_KEY = 'min-ferie-tur'

/** Rekkefølge: ?tur=… i URL-en → sist valgte (localStorage) → neste tur som ikke er over. */
function lesInitTur(): Tur {
  try {
    const q = hentTur(new URLSearchParams(window.location.search).get('tur'))
    if (q) {
      localStorage.setItem(TUR_KEY, q.id)
      return q
    }
    const lagret = hentTur(localStorage.getItem(TUR_KEY))
    if (lagret) return lagret
  } catch {
    // localStorage / URL utilgjengelig — bruk standard
  }
  return standardTur()
}

export function TurProvider({ children }: { children: ReactNode }) {
  const [tur, setTur] = useState<Tur>(lesInitTur)

  function velgTur(id: Tur['id']) {
    const valgt = TURER.find((t) => t.id === id)
    if (!valgt) return
    try {
      localStorage.setItem(TUR_KEY, id)
    } catch {
      // behold kun i minne
    }
    setTur(valgt)
  }

  return <TurContext.Provider value={{ tur, velgTur }}>{children}</TurContext.Provider>
}
