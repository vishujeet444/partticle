import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import type { Accent, ParticlePreset } from '../components/particles/particleOptions'

const LazyParticles = lazy(() =>
  import('../components/particles/LazyParticles').then((m) => ({ default: m.LazyParticles })),
)

export function Hero({
  density,
  accent,
  preset,
}: {
  density: number
  accent: Accent
  preset: ParticlePreset
}) {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <LazyParticles
            id="hero"
            density={density}
            accent={accent}
            preset={preset}
            className="absolute inset-0"
          />
        </Suspense>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(900px_400px_at_50%_30%,rgba(255,255,255,0.06),transparent_60%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/45" />
      </div>

      <Container className="relative z-10 pt-28 sm:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_24px_rgba(34,211,238,.45)]" />
              Built with React, Tailwind, Framer Motion, and tsParticles
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              A premium particle landing page for AI products.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-white/70 sm:text-lg">
              Futuristic depth, glassmorphism, and smooth micro-interactions—optimized for performance
              with lazy-loaded particles and responsive density.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="primary" onClick={() => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })}>
                Launch demo
              </Button>
              <Button
                variant="secondary"
                onClick={() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore features
              </Button>
            </div>
          </Reveal>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 1.2 }}
            className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/4 p-3 backdrop-blur-xl sm:grid-cols-4"
          >
            {[
              { k: '60 FPS', v: 'Optimized engine' },
              { k: 'Lazy', v: 'Loads on view' },
              { k: 'Motion', v: 'Framer transitions' },
              { k: 'Control', v: 'Density + accent' },
            ].map((s) => (
              <div key={s.k} className="rounded-xl bg-white/3 p-3 text-left ring-1 ring-white/8">
                <div className="text-sm font-semibold text-white">{s.k}</div>
                <div className="mt-1 text-xs text-white/60">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

