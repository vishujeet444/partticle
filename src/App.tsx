import { useEffect, useMemo, useState } from 'react'
import { Navbar } from './components/Navbar'
import { useTheme } from './hooks/useTheme'
import { Hero } from './sections/Hero'
import { Features } from './sections/Features'
import { ParticlePresets } from './sections/ParticlePresets'
import { Interactive } from './sections/Interactive'
import { CTA } from './sections/CTA'
import { Footer } from './sections/Footer'
import type { Accent, ParticlePreset } from './components/particles/particleOptions'

function App() {
  const { mode, setMode } = useTheme()

  const [density, setDensity] = useState<number>(() => {
    const raw = localStorage.getItem('partticle:density')
    const v = raw ? Number(raw) : 1
    return Number.isFinite(v) ? v : 1
  })

  const [accent, setAccent] = useState<Accent>(() => {
    const raw = localStorage.getItem('partticle:accent') as Accent | null
    return raw ?? 'indigo'
  })

  const [preset, setPreset] = useState<ParticlePreset>(() => {
    const raw = localStorage.getItem('partticle:preset') as ParticlePreset | null
    return raw ?? 'neonNetwork'
  })

  useEffect(() => {
    localStorage.setItem('partticle:density', String(density))
  }, [density])

  useEffect(() => {
    localStorage.setItem('partticle:accent', accent)
  }, [accent])

  useEffect(() => {
    localStorage.setItem('partticle:preset', preset)
  }, [preset])

  const safeDensity = useMemo(() => Math.min(1.55, Math.max(0.55, density)), [density])

  return (
    <div className="min-h-dvh">
      <Navbar themeMode={mode} onThemeChange={setMode} />
      <main>
        <Hero density={safeDensity} accent={accent} preset={preset} />
        <Features />
        <ParticlePresets
          density={safeDensity}
          accent={accent}
          activePreset={preset}
          onApply={setPreset}
        />
        <Interactive
          density={safeDensity}
          onDensityChange={setDensity}
          accent={accent}
          onAccentChange={setAccent}
          preset={preset}
        />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
