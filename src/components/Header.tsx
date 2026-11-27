import { motion } from 'framer-motion'
import { CalendarDays, Star, MapPin, Home } from 'lucide-react'
import { useReisefase } from '../context/reisefase-context'
import { useTur } from '../context/tur-context'

function beregnNedtelling(målDato: string, nå: Date) {
  const mål = new Date(målDato)
  const diff = mål.getTime() - nå.getTime()

  if (diff <= 0) return null

  const dager = Math.floor(diff / (1000 * 60 * 60 * 24))
  const timer = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutter = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const sekunder = Math.floor((diff % (1000 * 60)) / 1000)
  return { dager, timer, minutter, sekunder }
}

interface NedtellingEnhetProps {
  verdi: number
  etikett: string
  forsinkelse: number
}

function NedtellingEnhet({ verdi, etikett, forsinkelse }: NedtellingEnhetProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: forsinkelse, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center"
    >
      <motion.div
        key={verdi}
        initial={{ rotateX: -90, opacity: 0, scale: 0.96 }}
        animate={{ rotateX: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        className="glass rounded-xl w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mb-2"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <span className="text-2xl sm:text-3xl font-display tabular-nums text-white font-semibold"
          style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
          {String(verdi).padStart(2, '0')}
        </span>
      </motion.div>
      <span className="text-xs text-slate-400 uppercase tracking-widest font-medium">{etikett}</span>
    </motion.div>
  )
}

export function Header() {
  const { nå, fase, dagNr, totalDager, gjeldende } = useReisefase()
  const { tur } = useTur()
  const nedtelling = beregnNedtelling(tur.reisedatoer.avreiseTidspunkt, nå)

  return (
    <header className="relative overflow-hidden pt-20 pb-14 px-4">
      <div className="relative max-w-5xl mx-auto text-center">
        {/* Tags row */}
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="inline-flex items-center gap-1.5 border border-white/15 rounded-full px-3.5 py-1.5">
            <CalendarDays size={12} className="text-slate-300" strokeWidth={1.75} />
            <span className="text-xs text-slate-200 tracking-wide">{tur.datoBadge}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 border border-amber-400/40 rounded-full px-3.5 py-1.5 bg-amber-500/10">
            <Star size={12} className="text-amber-300" fill="currentColor" />
            <span className="text-xs text-amber-200 tracking-wide font-medium">{tur.badge}</span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          className="font-display text-5xl sm:text-6xl text-white mb-4 leading-tight tracking-tight"
          style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
        >
          {tur.tittel}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="text-slate-300 text-sm sm:text-base mb-12 max-w-xl mx-auto leading-relaxed"
        >
          {tur.reisedatoer.reiselinje} · {tur.reisedatoer.totaltNetter} netter
        </motion.p>

        {/* Countdown (før) · Dag X (under) · Vel hjemme (etter) */}
        {fase === 'før' && nedtelling ? (
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-slate-400 text-xs uppercase tracking-widest mb-5"
            >
              Avreise om
            </motion.p>
            <div className="flex items-start justify-center gap-4 sm:gap-6">
              <NedtellingEnhet verdi={nedtelling.dager} etikett="dager" forsinkelse={0.35} />
              <span className="text-slate-500 text-2xl mt-4" aria-hidden="true">:</span>
              <NedtellingEnhet verdi={nedtelling.timer} etikett="timer" forsinkelse={0.4} />
              <span className="text-slate-500 text-2xl mt-4" aria-hidden="true">:</span>
              <NedtellingEnhet verdi={nedtelling.minutter} etikett="min" forsinkelse={0.45} />
              <span className="text-slate-500 text-2xl mt-4" aria-hidden="true">:</span>
              <NedtellingEnhet verdi={nedtelling.sekunder} etikett="sek" forsinkelse={0.5} />
            </div>
          </div>
        ) : fase === 'under' ? (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-3 glass-gold rounded-2xl px-7 py-4"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            >
              <MapPin size={18} className="text-amber-400" strokeWidth={2} />
            </motion.div>
            <div className="text-left">
              <p className="text-amber-200 font-semibold leading-tight">
                Dag {dagNr} av {totalDager}
              </p>
              <p className="text-amber-100/70 text-xs mt-0.5">
                {gjeldende ? `Du er på ${gjeldende.navn}` : 'På reise'}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-3 glass rounded-2xl px-7 py-4"
          >
            <Home size={18} className="text-slate-300" strokeWidth={1.75} />
            <span className="text-slate-200 font-medium">Vel hjemme! Håper turen var fantastisk.</span>
          </motion.div>
        )}
      </div>
    </header>
  )
}
