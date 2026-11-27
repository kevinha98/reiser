import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, AlertTriangle } from "lucide-react"
import { Flagg, Flyselskap } from "./Merker"
import { landForIata } from "../lib/land"
import { useTur } from "../context/tur-context"
import type { FlygLeg } from "../turer/types"

// ─── FlygKort sub-component ───────────────────────────────────────────────────

function FlygKort({
  tittel,
  ben,
  startLukket = false,
  sammendrag,
}: {
  tittel: string
  ben: FlygLeg[]
  startLukket?: boolean
  sammendrag?: string
}) {
  const [apen, settApen] = useState(!startLukket)

  return (
    <div className="glass rounded-2xl p-5 self-start" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <button
        type="button"
        onClick={() => settApen((v) => !v)}
        aria-expanded={apen}
        className="w-full flex items-center gap-3 text-left"
      >
        <p className="text-slate-600 text-[10px] uppercase tracking-[0.2em]">{tittel}</p>
        <ChevronDown
          size={14}
          strokeWidth={1.5}
          className="ml-auto flex-shrink-0 text-slate-600"
          style={{
            transform: apen ? "rotate(180deg)" : "none",
            transition: "transform 200ms ease-out",
          }}
        />
      </button>

      {!apen && sammendrag && (
        <p className="text-slate-500 text-[11px] mt-3">{sammendrag}</p>
      )}

      <AnimatePresence initial={false}>
        {apen && (
          <motion.div
            key="ben"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="flex flex-col pt-5">
              {ben.map((leg, i) => (
                <div key={`${leg.iata}-${i}`} className="flex gap-3">
                  <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        background:
                          i === 0 || i === ben.length - 1
                            ? "rgba(148,163,184,0.6)"
                            : "rgba(148,163,184,0.3)",
                      }}
                    />
                    {i < ben.length - 1 && (
                      <div
                        className="w-px flex-1 my-1"
                        style={{ background: "rgba(255,255,255,0.06)", minHeight: "40px" }}
                      />
                    )}
                  </div>
                  <div className="pb-4 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      {landForIata(leg.iata) && <Flagg land={landForIata(leg.iata)!} />}
                      <span className="text-white font-mono font-bold text-sm">{leg.iata}</span>
                      <span className="text-slate-400 text-xs">{leg.by}</span>
                    </div>
                    <div className="flex gap-3 mt-0.5 flex-wrap">
                      {leg.ankomst && (
                        <span className="text-slate-500 text-[11px]">↓ {leg.ankomst}</span>
                      )}
                      {leg.avgang && (
                        <span className="text-slate-400 text-[11px]">↑ {leg.avgang}</span>
                      )}
                    </div>
                    {leg.fly && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-slate-500 text-[10px]">{leg.fly}</span>
                        {leg.flyselskap && <Flyselskap selskap={leg.flyselskap} />}
                        {leg.klasse && (
                          <span className="text-slate-600 text-[10px]">{leg.klasse}</span>
                        )}
                        {leg.seter && (
                          <span className="text-[10px]" style={{ color: "rgba(245,158,11,0.7)" }}>
                            Sete {leg.seter}
                          </span>
                        )}
                        {leg.opphold && (
                          <span className="text-slate-700 text-[10px]">⏱ {leg.opphold} opphold</span>
                        )}
                      </div>
                    )}
                    {leg.info && (
                      <div
                        className="mt-2 inline-flex items-center gap-1.5 rounded-md px-2 py-1"
                        style={{ background: "rgba(148,163,184,0.12)", border: "1px solid rgba(148,163,184,0.30)" }}
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "rgba(203,213,225,0.9)" }}>
                          {leg.info}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export function KartSeksjon() {
  const { tur } = useTur()
  const kart = tur.kart
  const STOPP = kart.stopp
  const [aktivStopp, setAktivStopp] = useState<string | null>(null)
  const valgtStopp = STOPP.find((s) => s.id === aktivStopp) ?? null

  function toggleStopp(id: string) {
    setAktivStopp((prev) => (prev === id ? null : id))
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
          className="mb-12 text-center"
        >
          <p
            className="text-slate-600 text-xs uppercase tracking-[0.2em] mb-3"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Reiserute
          </p>
          <h2
            className="text-white text-3xl"
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
          >
            {kart.heading}
          </h2>
          <p
            className="text-slate-600 text-xs mt-3"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Trykk på en by for flyinfo og hotell
          </p>
        </motion.div>

        {/* Map glass card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", duration: 0.5, bounce: 0, delay: 0.08 }}
          className="glass rounded-2xl overflow-hidden"
        >
          {/* SVG map */}
          <svg
            viewBox="0 0 700 500"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
            style={{ display: "block" }}
            aria-label={kart.ariaLabel}
          >
            <defs>
              <pattern id="grid-dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="0" cy="0" r="1" fill="rgba(255,255,255,0.04)" />
              </pattern>
              <radialGradient id="depth" cx="55%" cy="45%" r="60%">
                <stop offset="0%" stopColor="rgba(15,20,30,0)" />
                <stop offset="100%" stopColor="rgba(4,6,10,0.5)" />
              </radialGradient>
              <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glow-soft" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="700" height="500" fill="rgba(8,11,16,0.5)" />
            <rect width="700" height="500" fill="url(#grid-dots)" />
            <rect width="700" height="500" fill="url(#depth)" />

            <path
              d={kart.landPath}
              fill="rgba(100,116,139,0.05)"
              stroke="rgba(100,116,139,0.12)"
              strokeWidth="1"
            />

            {kart.hav.map((h) => (
              <text key={h.tekst} x={h.x} y={h.y} fill="rgba(56,189,248,0.17)" fontSize="9" fontFamily="DM Sans, sans-serif" textAnchor="middle">
                {h.tekst}
              </text>
            ))}

            {/* European departure chain */}
            <g opacity="1">
              {kart.europa.map((pkt, i) => {
                const siste = i === kart.europa.length - 1
                return (
                  <g key={pkt.iata}>
                    <circle cx={pkt.cx} cy={pkt.cy} r="3" fill="rgba(148,163,184,0.45)" />
                    <text x={pkt.cx + (pkt.labelDx ?? 8)} y={pkt.cy + (pkt.labelDy ?? 0)} fill="rgba(148,163,184,0.65)" fontSize="9" fontFamily="DM Sans, sans-serif" fontWeight="500">
                      {pkt.iata}
                    </text>
                    {siste && (
                      <text x={pkt.cx + 8} y={pkt.cy + 14} fill="rgba(100,116,139,0.55)" fontSize="8" fontFamily="DM Sans, sans-serif">
                        {kart.europaEtikett}
                      </text>
                    )}
                  </g>
                )
              })}
            </g>

            {/* European hops BGO -> CPH -> AMS */}
            <motion.path
              d={kart.europaPath}
              fill="none"
              stroke="rgba(148,163,184,0.4)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeInOut" }}
            />

            {/* Flight arc AMS -> Bangkok */}
            <motion.path
              d={kart.flyPath}
              fill="none"
              stroke="rgba(245,158,11,0.5)"
              strokeWidth="1.5"
              strokeDasharray="6 5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.0, delay: 0.9, ease: "easeInOut" }}
            />
            <motion.text
              x={kart.flyEtikett.x}
              y={kart.flyEtikett.y}
              fontSize="13"
              textAnchor="middle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.4, delay: 2.6 }}
            >
              ✈
            </motion.text>

            {/* Rute mellom stoppene i landet (bestilt) */}
            {kart.rutePath && (
              <motion.path
                d={kart.rutePath}
                fill="none"
                stroke="rgba(200,210,220,0.30)"
                strokeWidth="1.5"
                strokeDasharray="5 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2.0, delay: 0.9, ease: "easeInOut" }}
              />
            )}

            {/* Ruter som ikke er bestilt ennå */}
            {kart.manglePaths?.map((d) => (
              <motion.path
                key={d}
                d={d}
                fill="none"
                stroke="rgba(244,114,182,0.5)"
                strokeWidth="1.25"
                strokeDasharray="2 5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2.0, delay: 1.2, ease: "easeInOut" }}
              />
            ))}
            {kart.mangleEtikett && (
              <text
                x={kart.mangleEtikett.x}
                y={kart.mangleEtikett.y}
                fontSize="8"
                fill="rgba(244,114,182,0.7)"
                fontFamily="DM Sans, sans-serif"
                textAnchor="middle"
              >
                {kart.mangleEtikett.tekst}
              </text>
            )}

            {/* Return leg */}
            <motion.path
              d={kart.returPath}
              fill="none"
              stroke="rgba(245,158,11,0.22)"
              strokeWidth="1"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 2.5, ease: "easeInOut" }}
            />
            <motion.text
              x={kart.returEtikett.x}
              y={kart.returEtikett.y}
              fontSize="8"
              fill="rgba(245,158,11,0.45)"
              fontFamily="DM Sans, sans-serif"
              textAnchor="middle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.8, duration: 0.4 }}
            >
              {kart.returEtikett.tekst}
            </motion.text>

            {/* Interactive destination stops */}
            {STOPP.map((stop, i) => {
              const isLeft = stop.labelSide === "left"
              const lx = isLeft ? stop.cx - 16 : stop.cx + 16
              const textAnchor = isLeft ? "end" : "start"
              const isAktiv = aktivStopp === stop.id

              return (
                <motion.g
                  key={stop.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.4 + i * 0.3 }}
                  onClick={() => toggleStopp(stop.id)}
                  style={{ cursor: "pointer" }}
                  role="button"
                  aria-label={`Vis info om ${stop.navn}`}
                  aria-pressed={isAktiv}
                >
                  {isAktiv && (
                    <circle cx={stop.cx} cy={stop.cy} r="32" fill={stop.farge} opacity={0.10} />
                  )}
                  <circle
                    cx={stop.cx}
                    cy={stop.cy}
                    r="20"
                    fill="none"
                    stroke={stop.farge}
                    strokeWidth={isAktiv ? 1.5 : 0.75}
                    opacity={isAktiv ? 0.5 : 0.18}
                  />
                  <circle
                    cx={stop.cx}
                    cy={stop.cy}
                    r="11"
                    fill="none"
                    stroke={stop.farge}
                    strokeWidth="1"
                    opacity={isAktiv ? 0.65 : 0.35}
                  />
                  <circle
                    cx={stop.cx}
                    cy={stop.cy}
                    r="5.5"
                    fill={stop.farge}
                    filter="url(#glow)"
                  />
                  <text
                    x={lx}
                    y={stop.cy - 16}
                    fill={stop.farge}
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="700"
                    textAnchor={textAnchor}
                    opacity={0.75}
                  >
                    {stop.iata}
                  </text>
                  <text
                    x={lx}
                    y={stop.cy - 4}
                    fill="rgba(255,255,255,0.90)"
                    fontSize="12"
                    fontFamily="DM Sans, sans-serif"
                    fontWeight="600"
                    textAnchor={textAnchor}
                  >
                    {stop.navn}
                  </text>
                  <text
                    x={lx}
                    y={stop.cy + 9}
                    fill="rgba(100,116,139,0.85)"
                    fontSize="9"
                    fontFamily="DM Sans, sans-serif"
                    textAnchor={textAnchor}
                  >
                    {stop.periodeKort}
                  </text>
                </motion.g>
              )
            })}
          </svg>

          {/* Interactive info panel */}
          <AnimatePresence mode="wait">
            {valgtStopp && (
              <motion.div
                key={valgtStopp.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="border-t px-6 py-5"
                style={{
                  borderColor: "rgba(255,255,255,0.05)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: valgtStopp.farge }}
                    />
                    <div>
                      <h3 className="text-white font-semibold text-base leading-tight">
                        {valgtStopp.navn}
                      </h3>
                      <p className="text-slate-500 text-xs mt-0.5">
                        {valgtStopp.iata} · {valgtStopp.flyplass}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setAktivStopp(null)}
                    className="text-slate-600 hover:text-slate-400 transition-colors text-xl leading-none mt-0.5 px-1"
                    aria-label="Lukk"
                  >
                    ×
                  </button>
                </div>

                <p className="text-slate-500 text-xs mb-4 ml-[18px]">
                  {valgtStopp.beskrivelse}
                </p>

                <div
                  className={`grid gap-3 ${
                    valgtStopp.besok.length > 1
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1 max-w-sm"
                  }`}
                >
                  {valgtStopp.besok.map((b, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-3.5"
                      style={{
                        background: "rgba(255,255,255,0.025)",
                        border: `1px solid ${valgtStopp.farge}25`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-white text-xs font-semibold">
                          {b.datoFra} – {b.datoTil}
                        </span>
                        <span
                          className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                          style={{
                            background: `${valgtStopp.farge}18`,
                            color: valgtStopp.farge,
                          }}
                        >
                          {b.netter > 0 ? `${b.netter}n` : "transitt"}
                        </span>
                      </div>
                      {b.hotellUrl ? (
                        <a
                          href={b.hotellUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-300 text-xs mb-3 block hover:text-white"
                          style={{ transition: 'color 120ms ease-out' }}
                        >
                          Hotell: {b.hotell}
                        </a>
                      ) : (
                        <p className="text-slate-300 text-xs mb-3">Hotell: {b.hotell}</p>
                      )}
                      <div
                        className="space-y-1 pt-2 border-t"
                        style={{ borderColor: "rgba(255,255,255,0.05)" }}
                      >
                        <p className="text-slate-600 text-[10px]">↓ {b.ankomst}</p>
                        <p className="text-slate-600 text-[10px]">↑ {b.avgang}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Legend / nav */}
          <div
            className="px-6 pb-5 pt-3 flex flex-wrap gap-x-5 gap-y-2 border-t"
            style={{ borderColor: "rgba(255,255,255,0.04)" }}
          >
            {STOPP.map((stop) => (
              <motion.button
                key={stop.id}
                onClick={() => toggleStopp(stop.id)}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 py-0.5"
                style={{ fontFamily: "'DM Sans', sans-serif", transition: 'opacity 120ms ease-out' }}
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: stop.farge }}
                />
                <span
                  className="text-xs transition-colors"
                  style={{
                    color:
                      aktivStopp === stop.id
                        ? "rgba(255,255,255,0.75)"
                        : "rgba(100,116,139,0.85)",
                  }}
                >
                  {stop.navn} · {stop.periodeKort}
                </span>
              </motion.button>
            ))}
            <div className="flex items-center gap-2">
              <div className="w-4 h-px border-t border-dashed border-amber-500/40" />
              <span
                className="text-slate-600 text-xs"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {kart.legende}
              </span>
            </div>
          </div>
        </motion.div>

        {/* International flight cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", duration: 0.45, bounce: 0, delay: 0.1 }}
          className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <FlygKort
            tittel={kart.utreiseTittel}
            ben={kart.utreise}
            startLukket={kart.utreiseLukket}
            sammendrag={kart.utreiseSammendrag}
          />
          <FlygKort tittel={kart.hjemreiseTittel} ben={kart.hjemreise} />
        </motion.div>

        {/* Flyvninger som ikke er bestilt ennå */}
        {kart.mangler && kart.mangler.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", duration: 0.45, bounce: 0, delay: 0.1 }}
            className="mt-4 rounded-2xl p-5"
            style={{
              background: "rgba(244,114,182,0.06)",
              border: "1px solid rgba(244,114,182,0.30)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={13} style={{ color: "#f472b6" }} strokeWidth={2} />
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: "#f9a8d4" }}>
                Mangler — ikke bestilt ennå
              </p>
            </div>
            <ul className="space-y-2">
              {kart.mangler.map((m) => (
                <li key={`${m.fra}-${m.til}`} className="text-sm">
                  <span className="text-white font-medium">
                    {m.fra} → {m.til}
                  </span>
                  <span className="text-slate-400"> · {m.dato} · {m.merknad}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

      </div>
    </section>
  )
}
