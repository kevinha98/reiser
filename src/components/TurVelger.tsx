import { motion } from 'framer-motion'
import { TURER } from '../turer'
import { useTur } from '../context/tur-context'

/** Bryter mellom turene (Thailand / Vietnam). Valget huskes i localStorage. */
export function TurVelger() {
  const { tur, velgTur } = useTur()

  return (
    <div className="relative z-20 flex justify-center pt-5 px-4">
      <div
        role="radiogroup"
        aria-label="Velg tur"
        className="inline-flex gap-1 rounded-full p-1"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.10)',
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {TURER.map((t) => {
          const aktiv = t.id === tur.id
          return (
            <button
              key={t.id}
              role="radio"
              aria-checked={aktiv}
              onClick={() => velgTur(t.id)}
              className="relative rounded-full px-4 py-1.5 text-sm cursor-pointer"
              style={{
                color: aktiv ? '#f5dfa8' : 'rgba(148,163,184,0.9)',
                fontWeight: aktiv ? 600 : 500,
                transition: 'color 150ms ease-out',
              }}
            >
              {aktiv && (
                <motion.span
                  layoutId="tur-pill"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'rgba(245,223,168,0.12)',
                    border: '1px solid rgba(245,223,168,0.32)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">
                {t.valgNavn} <span className="opacity-60 text-xs">{t.tittel.split(' ').pop()}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
