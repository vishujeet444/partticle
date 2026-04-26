import type { PropsWithChildren } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '../utils/cn'

type Variant = 'primary' | 'secondary' | 'ghost'

export function Button({
  children,
  className,
  variant = 'primary',
  ...props
}: PropsWithChildren<
  HTMLMotionProps<'button'> & { variant?: Variant }
>) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 disabled:opacity-60'

  const styles: Record<Variant, string> = {
    primary:
      'text-white shadow-glow bg-gradient-to-b from-white/14 to-white/6 border border-white/12 hover:border-white/20',
    secondary:
      'text-white/90 glass hover:bg-white/7 border border-white/12 hover:border-white/18',
    ghost: 'text-white/80 hover:text-white hover:bg-white/6 border border-transparent',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={cn(base, styles[variant], className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,.35),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,.28),transparent_50%)] opacity-80"
        />
      ) : null}
    </motion.button>
  )
}

