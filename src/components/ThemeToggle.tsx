import { motion } from 'framer-motion'
import type { ThemeMode } from '../hooks/useTheme'
import { cn } from '../utils/cn'

const modes: ThemeMode[] = ['dark', 'light', 'system']

function nextMode(mode: ThemeMode): ThemeMode {
  const idx = modes.indexOf(mode)
  return modes[(idx + 1) % modes.length] ?? 'system'
}

export function ThemeToggle({
  mode,
  onChange,
  className,
}: {
  mode: ThemeMode
  onChange: (mode: ThemeMode) => void
  className?: string
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onChange(nextMode(mode))}
      className={cn(
        'glass inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-white/85 hover:text-white',
        className,
      )}
      aria-label="Toggle theme"
      title="Theme: dark → light → system"
    >
      <span className="h-2 w-2 rounded-full bg-gradient-to-r from-neon-indigo via-neon-violet to-neon-cyan shadow-[0_0_24px_rgba(99,102,241,.45)]" />
      <span className="capitalize">{mode}</span>
    </motion.button>
  )
}

