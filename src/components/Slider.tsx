import { cn } from '../utils/cn'

export function Slider({
  value,
  min,
  max,
  step,
  onChange,
  className,
  label,
}: {
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  className?: string
  label: string
}) {
  return (
    <label className={cn('grid gap-2 text-left', className)}>
      <div className="flex items-center justify-between text-xs text-white/75">
        <span>{label}</span>
        <span className="tabular-nums text-white/85">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 outline-none
        [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none
        [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white/85
        [&::-webkit-slider-thumb]:shadow-[0_0_24px_rgba(34,211,238,.25)]"
      />
    </label>
  )
}

