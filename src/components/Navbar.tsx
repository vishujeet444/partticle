import { motion } from 'framer-motion'
import { useScrollY } from '../hooks/useScrollY'
import type { ThemeMode } from '../hooks/useTheme'
import { cn } from '../utils/cn'
import { Container } from './Container'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '#features', label: 'Features' },
  { href: '#interactive', label: 'Interactive' },
  { href: '#pricing', label: 'CTA' },
]

export function Navbar({
  themeMode,
  onThemeChange,
}: {
  themeMode: ThemeMode
  onThemeChange: (mode: ThemeMode) => void
}) {
  const y = useScrollY()
  const elevated = y > 12

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <Container className="pointer-events-auto">
        <motion.nav
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          className={cn(
            'mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3',
            elevated ? 'glass' : 'bg-transparent',
          )}
        >
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
          >
            <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-white/8 ring-1 ring-white/12">
              <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-r from-neon-indigo to-neon-cyan shadow-[0_0_30px_rgba(34,211,238,.35)]" />
            </span>
            <span className="text-white/90 group-hover:text-white transition">Partticle</span>
          </a>

          <div className="hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-2 text-xs font-medium text-white/70 hover:text-white hover:bg-white/6 transition"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="hidden rounded-xl border border-white/12 bg-white/6 px-3 py-2 text-xs font-medium text-white/85 hover:bg-white/10 hover:border-white/18 transition sm:inline-flex"
            >
              Get started
            </a>
            <ThemeToggle mode={themeMode} onChange={onThemeChange} />
          </div>
        </motion.nav>
      </Container>
    </div>
  )
}

