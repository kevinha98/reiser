import { motion } from 'framer-motion'
import { KeyRound } from 'lucide-react'
import { useTur } from '../context/tur-context'

/** Bestillingskoder. Vises bare når den gitignorede lokale filen finnes (aldri på GitHub Pages). */
export function Referanser() {
  const { tur } = useTur()
  const refs = tur.referanser ?? []
  if (refs.length === 0) return null
  return (
    <section className="px-4 mb-16 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl p-5"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(245,223,168,0.18)' }}
      >
        <h2 className="flex items-center gap-2 text-lg text-white mb-1" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
          <KeyRound size={16} strokeWidth={1.75} style={{ color: '#f5dfa8' }} />
          Bestillingsreferanser
        </h2>
        <p className="text-slate-400 text-xs mb-4">Kun synlig lokalt — ligger i en fil som ikke er med i det offentlige repoet.</p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          {refs.map((r) => (
            <div key={r.kode + r.etikett} className="flex items-baseline justify-between gap-3 text-sm">
              <dt className="text-slate-300">{r.etikett}</dt>
              <dd className="font-mono text-xs select-all" style={{ color: '#f5dfa8' }}>{r.kode}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}
