import { createContext, useContext } from 'react'
import type { Tur } from '../turer'

export interface TurVerdi {
  tur: Tur
  velgTur: (id: Tur['id']) => void
}

export const TurContext = createContext<TurVerdi | null>(null)

export function useTur(): TurVerdi {
  const c = useContext(TurContext)
  if (!c) throw new Error('useTur må brukes innenfor en TurProvider')
  return c
}
