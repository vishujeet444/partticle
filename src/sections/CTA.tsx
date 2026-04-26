import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'

export function CTA() {
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_320px_at_10%_0%,rgba(99,102,241,.26),transparent_60%),radial-gradient(900px_320px_at_90%_20%,rgba(34,211,238,.16),transparent_55%)]"
            />
            <div className="relative z-10 grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
              <div>
                <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                  Ship a landing page that feels expensive.
                </h2>
                <p className="mt-4 max-w-xl text-pretty text-sm text-white/65 sm:text-base">
                  This template is intentionally minimal—but the system is production-ready: typed
                  components, lazy loading, and motion that respects performance.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Button variant="primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                  Back to top
                </Button>
                <a
                  className="glass inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium text-white/85 hover:text-white hover:bg-white/7 transition"
                  href="https://github.com/tsparticles/tsparticles"
                  target="_blank"
                  rel="noreferrer"
                >
                  tsParticles docs
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

