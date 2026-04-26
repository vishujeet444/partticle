import { lazy, Suspense, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { Button } from '../components/Button'
import type { Accent, ParticlePreset } from '../components/particles/particleOptions'
import { PARTICLE_PRESETS } from '../components/particles/particleOptions'

const LazyParticles = lazy(() =>
  import('../components/particles/LazyParticles').then((m) => ({ default: m.LazyParticles })),
)

export function ParticlePresets({
  density,
  accent,
  activePreset,
  onApply,
}: {
  density: number
  accent: Accent
  activePreset: ParticlePreset
  onApply: (preset: ParticlePreset) => void
}) {
  const previewDensity = useMemo(() => Math.min(1.15, Math.max(0.75, density)), [density])

  return (
    <section id="presets" className="relative py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Choose your particle style.
            </h2>
            <p className="mt-4 text-pretty text-sm text-white/65 sm:text-base">
              Here are 12 modern presets. Pick one and it will apply to the Hero and the Interactive
              preview. (All previews are lazy-loaded for performance.)
            </p>
          </div>
        </Reveal>

        <motion.div
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2, margin: '0px 0px -80px 0px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
        >
          {PARTICLE_PRESETS.map((p) => {
            const active = p.id === activePreset
            return (
              <motion.div
                key={p.id}
                variants={{
                  hidden: { opacity: 0, y: 16, filter: 'blur(6px)' },
                  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="glass relative overflow-hidden rounded-2xl"
              >
                <div className="relative h-40">
                  <div className="absolute inset-0">
                    <Suspense fallback={null}>
                      <LazyParticles
                        id={`preset-${p.id}`}
                        density={previewDensity}
                        accent={accent}
                        preset={p.id}
                        className="absolute inset-0"
                      />
                    </Suspense>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/65"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-black/35 px-3 py-1 text-xs text-white/75 ring-1 ring-white/10 backdrop-blur">
                    Preview
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-semibold text-white">{p.name}</div>
                      <div className="mt-1 text-sm text-white/60">{p.desc}</div>
                    </div>
                    <span
                      className={
                        active
                          ? 'rounded-full bg-emerald-400/15 px-2 py-1 text-[11px] font-medium text-emerald-200 ring-1 ring-emerald-400/25'
                          : 'rounded-full bg-white/6 px-2 py-1 text-[11px] font-medium text-white/65 ring-1 ring-white/10'
                      }
                    >
                      {active ? 'Active' : 'Preset'}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <Button
                      variant={active ? 'secondary' : 'primary'}
                      className="w-full"
                      onClick={() => onApply(p.id)}
                    >
                      {active ? 'Applied' : 'Apply'}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}

