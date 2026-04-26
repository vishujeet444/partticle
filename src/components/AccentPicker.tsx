import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import type { Accent } from './particles/particleOptions'

const accents: Array<{ id: Accent; label: string; ring: string; dot: string }> = [
  { id: 'indigo', label: 'Indigo', ring: 'ring-[rgba(99,102,241,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(99,102,241,1),rgba(34,211,238,1))]' },
  { id: 'violet', label: 'Violet', ring: 'ring-[rgba(168,85,247,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(168,85,247,1),rgba(232,121,249,1))]' },
  { id: 'cyan', label: 'Cyan', ring: 'ring-[rgba(34,211,238,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(34,211,238,1),rgba(99,102,241,1))]' },
  { id: 'fuchsia', label: 'Fuchsia', ring: 'ring-[rgba(232,121,249,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(232,121,249,1),rgba(168,85,247,1))]' },
  { id: 'emerald', label: 'Emerald', ring: 'ring-[rgba(16,185,129,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(16,185,129,1),rgba(34,211,238,1))]' },
  { id: 'teal', label: 'Teal', ring: 'ring-[rgba(20,184,166,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(20,184,166,1),rgba(56,189,248,1))]' },
  { id: 'sky', label: 'Sky', ring: 'ring-[rgba(56,189,248,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(56,189,248,1),rgba(99,102,241,1))]' },
  { id: 'blue', label: 'Blue', ring: 'ring-[rgba(59,130,246,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(59,130,246,1),rgba(168,85,247,1))]' },
  { id: 'amber', label: 'Amber', ring: 'ring-[rgba(245,158,11,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(245,158,11,1),rgba(249,115,22,1))]' },
  { id: 'orange', label: 'Orange', ring: 'ring-[rgba(249,115,22,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(249,115,22,1),rgba(244,63,94,1))]' },
  { id: 'rose', label: 'Rose', ring: 'ring-[rgba(244,63,94,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(244,63,94,1),rgba(236,72,153,1))]' },
  { id: 'red', label: 'Red', ring: 'ring-[rgba(239,68,68,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(239,68,68,1),rgba(249,115,22,1))]' },
  { id: 'lime', label: 'Lime', ring: 'ring-[rgba(132,204,22,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(132,204,22,1),rgba(16,185,129,1))]' },
  { id: 'mint', label: 'Mint', ring: 'ring-[rgba(45,212,191,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(45,212,191,1),rgba(34,211,238,1))]' },
  { id: 'aqua', label: 'Aqua', ring: 'ring-[rgba(34,211,238,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(34,211,238,1),rgba(56,189,248,1))]' },
  { id: 'pink', label: 'Pink', ring: 'ring-[rgba(236,72,153,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(236,72,153,1),rgba(232,121,249,1))]' },
  { id: 'purple', label: 'Purple', ring: 'ring-[rgba(147,51,234,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(147,51,234,1),rgba(99,102,241,1))]' },
  { id: 'gold', label: 'Gold', ring: 'ring-[rgba(250,204,21,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(250,204,21,1),rgba(245,158,11,1))]' },
  { id: 'ice', label: 'Ice', ring: 'ring-[rgba(125,211,252,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(125,211,252,1),rgba(34,211,238,1))]' },
  { id: 'mono', label: 'Mono', ring: 'ring-[rgba(229,231,235,.45)]', dot: 'bg-[linear-gradient(90deg,rgba(229,231,235,1),rgba(148,163,184,1))]' },
]

export function AccentPicker({
  value,
  onChange,
  className,
}: {
  value: Accent
  onChange: (accent: Accent) => void
  className?: string
}) {
  return (
    <div className={cn('grid gap-2', className)}>
      <div className="flex items-center justify-between text-xs text-white/75">
        <span>Background accent</span>
        <span className="text-white/85">{accents.find((a) => a.id === value)?.label}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {accents.map((a) => {
          const active = a.id === value
          return (
            <motion.button
              key={a.id}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onChange(a.id)}
              className={cn(
                'glass inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-white/80 hover:text-white ring-1 ring-white/10',
                active ? cn('ring-2', a.ring) : '',
              )}
            >
              <span className={cn('h-3 w-3 rounded-full', a.dot)} />
              {a.label}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

