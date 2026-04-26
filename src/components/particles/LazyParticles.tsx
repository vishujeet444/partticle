import { useEffect, useMemo, useRef, useState } from 'react'
import { initParticlesEngine, Particles } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useInView } from '../../hooks/useInView'
import { useWindowSize } from '../../hooks/useWindowSize'
import { createParticleOptions, type Accent, type ParticlePreset } from './particleOptions'

let engineInit: Promise<void> | null = null

export function LazyParticles({
  id,
  density,
  accent,
  preset,
  className,
}: {
  id: string
  density: number
  accent: Accent
  preset: ParticlePreset
  className?: string
}) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const inView = useInView(hostRef, { threshold: 0.12 })
  const { w } = useWindowSize()
  const isMobile = w > 0 ? w < 640 : false
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (ready) return
    if (!engineInit) {
      engineInit = initParticlesEngine(async (engine) => {
        await loadSlim(engine)
      })
    }
    engineInit.then(() => setReady(true))
  }, [ready])

  const options = useMemo(
    () => createParticleOptions({ density, isMobile, accent, preset }),
    [density, isMobile, accent, preset],
  )

  return (
    <div ref={hostRef} className={className}>
      {inView && ready ? (
        <Particles
          id={id}
          options={options}
          className="absolute inset-0 h-full w-full"
        />
      ) : null}
    </div>
  )
}

