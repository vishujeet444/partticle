import { lazy, Suspense } from 'react'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { Slider } from '../components/Slider'
import { AccentPicker } from '../components/AccentPicker'
import type { Accent, ParticlePreset } from '../components/particles/particleOptions'

const LazyParticles = lazy(() =>
  import('../components/particles/LazyParticles').then((m) => ({ default: m.LazyParticles })),
)

export function Interactive({
  density,
  onDensityChange,
  accent,
  onAccentChange,
  preset,
}: {
  density: number
  onDensityChange: (v: number) => void
  accent: Accent
  onAccentChange: (a: Accent) => void
  preset: ParticlePreset
}) {
  return (
    <section id="interactive" className="relative py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal>
            <div>
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                Interactive particles, tuned in real time.
              </h2>
              <p className="mt-4 text-pretty text-sm text-white/65 sm:text-base">
                Move your cursor to grab/repulse. Click to spawn new nodes. The particle system is
                lazy-mounted when this section enters the viewport.
              </p>

              <div className="mt-8 grid gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <Slider
                  label="Particle density"
                  value={density}
                  min={0.55}
                  max={1.55}
                  step={0.05}
                  onChange={onDensityChange}
                />
                <AccentPicker value={accent} onChange={onAccentChange} />
                <div className="rounded-xl bg-black/20 p-4 text-xs text-white/60 ring-1 ring-white/8">
                  Tip: on mobile we automatically reduce count/speed to keep FPS stable.
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="glass relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0">
                <Suspense fallback={null}>
                  <LazyParticles
                    id="interactive"
                    density={Math.min(1.85, density + 0.15)}
                    accent={accent}
                    preset={preset}
                    className="absolute inset-0"
                  />
                </Suspense>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(700px_280px_at_20%_10%,rgba(255,255,255,0.10),transparent_60%)]"
                />
              </div>

              <div className="relative z-10 p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/6 px-3 py-1.5 text-xs font-medium text-white/75 ring-1 ring-white/10">
                  Live preview
                  <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_18px_rgba(34,211,238,.5)]" />
                </div>
                <div className="mt-4 text-lg font-semibold tracking-tight text-white sm:text-xl">
                  Cursor-reactive network
                </div>
                <div className="mt-2 max-w-md text-sm text-white/65">
                  Grab links, push nodes, and feel the depth. This panel uses the same optimized
                  particle config as the hero, with a slightly higher density.
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    { k: 'Hover', v: 'Grab + repulse' },
                    { k: 'Click', v: 'Push particles' },
                    { k: 'Links', v: 'Network lines' },
                    { k: 'Opacity', v: 'Animated shimmer' },
                  ].map((s) => (
                    <div
                      key={s.k}
                      className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur"
                    >
                      <div className="text-xs text-white/60">{s.k}</div>
                      <div className="mt-1 text-sm font-semibold text-white">{s.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

