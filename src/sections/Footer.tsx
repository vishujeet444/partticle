import { Container } from '../components/Container'

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-semibold text-white/90">Partticle</div>
            <div className="mt-1 text-xs text-white/55">
              Futuristic particles • Glass UI • Motion-first
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { href: '#features', label: 'Features' },
              { href: '#interactive', label: 'Interactive' },
              { href: '#pricing', label: 'CTA' },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-2 text-xs font-medium text-white/65 hover:text-white hover:bg-white/6 transition"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 text-xs text-white/45">
          © {new Date().getFullYear()} Partticle. Built with Vite + React + Tailwind + Framer Motion +
          tsParticles.
        </div>
      </Container>
    </footer>
  )
}

