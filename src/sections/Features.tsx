import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'

const items = [
  {
    title: 'Network particles',
    desc: 'Glowing nodes + link lines tuned for stability and depth.',
  },
  {
    title: 'Micro-interactions',
    desc: 'Hover scaling, tap feedback, and smooth section reveals.',
  },
  {
    title: 'Glass UI system',
    desc: 'Consistent spacing, blur layers, and subtle gradients.',
  },
  {
    title: 'Performance-first',
    desc: 'Lazy-loaded particles, mobile density reduction, and memoized configs.',
  },
  {
    title: 'Theme & controls',
    desc: 'Dark/light/system mode, density slider, and accent picker.',
  },
  {
    title: 'Production-ready',
    desc: 'Clean structure, typed components, and minimal CSS outside Tailwind.',
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for modern AI/SaaS aesthetics.
            </h2>
            <p className="mt-4 text-pretty text-sm text-white/65 sm:text-base">
              A minimal, futuristic landing page that feels premium—without sacrificing Lighthouse.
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
            show: {
              transition: { staggerChildren: 0.08 },
            },
          }}
        >
          {items.map((it) => (
            <motion.div
              key={it.title}
              variants={{
                hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
                show: { opacity: 1, y: 0, filter: 'blur(0px)' },
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group glass relative overflow-hidden rounded-2xl p-5"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(600px_200px_at_20%_0%,rgba(99,102,241,.22),transparent_60%),radial-gradient(600px_240px_at_90%_10%,rgba(168,85,247,.20),transparent_60%)]" />
              <div className="relative">
                <div className="text-base font-semibold text-white">{it.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-white/65">{it.desc}</div>
                <div className="mt-4 h-px w-full bg-gradient-to-r from-white/10 via-white/8 to-transparent" />
                <div className="mt-4 text-xs text-white/55">
                  Hover to see depth • Scroll to reveal
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}

