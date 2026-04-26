import type { ISourceOptions } from '@tsparticles/engine'

export type Accent =
  | 'indigo'
  | 'violet'
  | 'cyan'
  | 'fuchsia'
  | 'emerald'
  | 'teal'
  | 'sky'
  | 'blue'
  | 'amber'
  | 'orange'
  | 'rose'
  | 'red'
  | 'lime'
  | 'mint'
  | 'aqua'
  | 'pink'
  | 'purple'
  | 'gold'
  | 'ice'
  | 'mono'

type Obj = Record<string, unknown>
function mergeObj<T>(base: T | undefined, patch: Obj): T {
  const b = (base ?? {}) as unknown as Obj
  return { ...b, ...patch } as unknown as T
}

export type ParticlePreset =
  | 'neonNetwork'
  | 'softNetwork'
  | 'sparkles'
  | 'glowDust'
  | 'floatingOrbs'
  | 'meteorShower'
  | 'matrixDrift'
  | 'pulseLinks'
  | 'constellation'
  | 'minimalDots'
  | 'auraFog'
  | 'warpSpeed'
  | 'embers'
  | 'bubbles'
  | 'snow'
  | 'horizonFlow'
  | 'ionStorm'
  | 'microLinks'
  | 'bigNodes'
  | 'calmDrift'

export const PARTICLE_PRESETS: Array<{
  id: ParticlePreset
  name: string
  desc: string
}> = [
  { id: 'neonNetwork', name: 'Neon Network', desc: 'Glowing nodes with balanced links.' },
  { id: 'softNetwork', name: 'Soft Network', desc: 'Subtle depth, slower motion.' },
  { id: 'sparkles', name: 'Sparkles', desc: 'Twinkling points with light links.' },
  { id: 'glowDust', name: 'Glow Dust', desc: 'Tiny particles with shimmering opacity.' },
  { id: 'floatingOrbs', name: 'Floating Orbs', desc: 'Larger orbs, gentle drift.' },
  { id: 'meteorShower', name: 'Meteor Shower', desc: 'Directional streak-like motion.' },
  { id: 'matrixDrift', name: 'Matrix Drift', desc: 'Vertical drift, cyber vibe.' },
  { id: 'pulseLinks', name: 'Pulse Links', desc: 'Link emphasis + rhythmic motion.' },
  { id: 'constellation', name: 'Constellation', desc: 'Sparse stars with long links.' },
  { id: 'minimalDots', name: 'Minimal Dots', desc: 'Clean dots, no distractions.' },
  { id: 'auraFog', name: 'Aura Fog', desc: 'Low contrast haze + soft nodes.' },
  { id: 'warpSpeed', name: 'Warp Speed', desc: 'Faster motion, high energy.' },
  { id: 'embers', name: 'Embers', desc: 'Warm, floating sparks.' },
  { id: 'bubbles', name: 'Bubbles', desc: 'Soft bubbles with light links.' },
  { id: 'snow', name: 'Snow', desc: 'Slow falling particles.' },
  { id: 'horizonFlow', name: 'Horizon Flow', desc: 'Wide, cinematic lateral drift.' },
  { id: 'ionStorm', name: 'Ion Storm', desc: 'Dense, energetic, electric feel.' },
  { id: 'microLinks', name: 'Micro Links', desc: 'More nodes, shorter links.' },
  { id: 'bigNodes', name: 'Big Nodes', desc: 'Bold particles with fewer links.' },
  { id: 'calmDrift', name: 'Calm Drift', desc: 'Very smooth, minimal motion.' },
]

export function createParticleOptions({
  density,
  isMobile,
  accent,
  preset,
}: {
  density: number
  isMobile: boolean
  accent: Accent
  preset: ParticlePreset
}): ISourceOptions {
  const baseCount = isMobile ? 38 : 92
  const numberValue = Math.max(18, Math.round(baseCount * density))

  const accentRgb: Record<Accent, string> = {
    indigo: '99,102,241',
    violet: '168,85,247',
    cyan: '34,211,238',
    fuchsia: '232,121,249',
    emerald: '16,185,129',
    teal: '20,184,166',
    sky: '56,189,248',
    blue: '59,130,246',
    amber: '245,158,11',
    orange: '249,115,22',
    rose: '244,63,94',
    red: '239,68,68',
    lime: '132,204,22',
    mint: '45,212,191',
    aqua: '34,211,238',
    pink: '236,72,153',
    purple: '147,51,234',
    gold: '250,204,21',
    ice: '125,211,252',
    mono: '229,231,235',
  }

  const glow = accentRgb[accent]

  const base: ISourceOptions = {
    fpsLimit: 60,
    detectRetina: true,
    fullScreen: { enable: false },
    background: { color: { value: 'transparent' } },
    particles: {
      number: {
        value: numberValue,
        density: { enable: true, width: isMobile ? 900 : 1100, height: isMobile ? 900 : 1100 },
      },
      color: { value: [`rgb(${glow})`, 'rgba(255,255,255,0.85)'] },
      links: {
        enable: true,
        distance: isMobile ? 120 : 155,
        opacity: 0.26,
        color: `rgba(${glow},0.35)`,
        width: 1,
      },
      move: {
        enable: true,
        speed: isMobile ? 0.75 : 1.15,
        direction: 'none',
        outModes: { default: 'out' },
      },
      opacity: {
        value: { min: 0.12, max: 0.55 },
        animation: { enable: true, speed: 0.8, sync: false },
      },
      size: {
        value: { min: 1, max: isMobile ? 2.6 : 3.2 },
        animation: { enable: true, speed: 1.2, sync: false },
      },
      shape: { type: 'circle' },
    },
    interactivity: {
      detectsOn: 'window',
      events: {
        onHover: { enable: true, mode: ['grab', 'repulse'] },
        onClick: { enable: true, mode: ['push'] },
        resize: { enable: true, delay: 0.2 },
      },
      modes: {
        grab: {
          distance: isMobile ? 110 : 140,
          links: { opacity: 0.22 },
        },
        repulse: {
          distance: isMobile ? 110 : 160,
          duration: 0.35,
        },
        push: { quantity: isMobile ? 1 : 2 },
      },
    },
    smooth: true,
  }

  const p = base.particles!

  switch (preset) {
    case 'softNetwork': {
      p.move = mergeObj(p.move, { speed: isMobile ? 0.5 : 0.85 })
      p.links = mergeObj(p.links, { opacity: 0.18, distance: isMobile ? 140 : 190 })
      p.opacity = { value: { min: 0.1, max: 0.4 }, animation: { enable: true, speed: 0.55, sync: false } }
      return base
    }
    case 'sparkles': {
      p.links = mergeObj(p.links, { opacity: 0.12, distance: isMobile ? 110 : 140 })
      p.opacity = { value: { min: 0.05, max: 0.7 }, animation: { enable: true, speed: 1.6, sync: false } }
      p.size = { value: { min: 1, max: isMobile ? 2.2 : 2.8 }, animation: { enable: true, speed: 2.0, sync: false } }
      return base
    }
    case 'glowDust': {
      p.links = mergeObj(p.links, { enable: false })
      p.size = { value: { min: 0.8, max: isMobile ? 1.8 : 2.2 }, animation: { enable: true, speed: 1.4, sync: false } }
      p.opacity = { value: { min: 0.08, max: 0.5 }, animation: { enable: true, speed: 1.0, sync: false } }
      p.move = mergeObj(p.move, { speed: isMobile ? 0.55 : 0.9 })
      return base
    }
    case 'floatingOrbs': {
      p.links = mergeObj(p.links, { opacity: 0.08, distance: isMobile ? 160 : 240 })
      p.size = { value: { min: 2.2, max: isMobile ? 4.0 : 6.2 }, animation: { enable: true, speed: 0.8, sync: false } }
      p.opacity = { value: { min: 0.08, max: 0.28 }, animation: { enable: true, speed: 0.5, sync: false } }
      p.move = mergeObj(p.move, { speed: isMobile ? 0.35 : 0.55 })
      return base
    }
    case 'meteorShower': {
      p.links = mergeObj(p.links, { enable: false })
      p.move = mergeObj(p.move, { direction: 'right', speed: isMobile ? 1.2 : 2.0, straight: true })
      p.opacity = { value: { min: 0.08, max: 0.35 }, animation: { enable: true, speed: 0.9, sync: false } }
      p.size = { value: { min: 0.7, max: isMobile ? 2.0 : 2.6 }, animation: { enable: true, speed: 1.4, sync: false } }
      return base
    }
    case 'matrixDrift': {
      p.links = mergeObj(p.links, { opacity: 0.1, distance: isMobile ? 120 : 160 })
      p.move = mergeObj(p.move, { direction: 'bottom', speed: isMobile ? 0.9 : 1.45 })
      p.opacity = { value: { min: 0.08, max: 0.42 }, animation: { enable: true, speed: 0.85, sync: false } }
      return base
    }
    case 'pulseLinks': {
      p.links = mergeObj(p.links, { opacity: 0.34, width: 1 })
      p.move = mergeObj(p.move, { speed: isMobile ? 0.7 : 1.0 })
      p.opacity = { value: { min: 0.12, max: 0.6 }, animation: { enable: true, speed: 1.1, sync: false } }
      return base
    }
    case 'constellation': {
      p.number = mergeObj(p.number, { value: Math.max(14, Math.round((isMobile ? 22 : 42) * density)) })
      p.links = mergeObj(p.links, { opacity: 0.18, distance: isMobile ? 170 : 260 })
      p.size = { value: { min: 0.8, max: isMobile ? 2.2 : 2.8 }, animation: { enable: true, speed: 0.9, sync: false } }
      p.move = mergeObj(p.move, { speed: isMobile ? 0.45 : 0.7 })
      return base
    }
    case 'minimalDots': {
      p.links = mergeObj(p.links, { enable: false })
      p.size = { value: { min: 1, max: isMobile ? 2.2 : 2.6 } }
      p.opacity = { value: { min: 0.22, max: 0.5 } }
      p.move = mergeObj(p.move, { speed: isMobile ? 0.5 : 0.8 })
      return base
    }
    case 'auraFog': {
      p.links = mergeObj(p.links, { opacity: 0.1, distance: isMobile ? 140 : 220 })
      p.opacity = { value: { min: 0.05, max: 0.22 }, animation: { enable: true, speed: 0.35, sync: false } }
      p.size = { value: { min: 2.2, max: isMobile ? 4.6 : 7.2 }, animation: { enable: true, speed: 0.35, sync: false } }
      p.move = mergeObj(p.move, { speed: isMobile ? 0.25 : 0.42 })
      return base
    }
    case 'warpSpeed': {
      p.links = mergeObj(p.links, { opacity: 0.2, distance: isMobile ? 120 : 155 })
      p.move = mergeObj(p.move, { speed: isMobile ? 1.35 : 2.4 })
      p.opacity = { value: { min: 0.08, max: 0.52 }, animation: { enable: true, speed: 1.0, sync: false } }
      return base
    }
    case 'embers': {
      p.links = mergeObj(p.links, { enable: false })
      p.color = { value: [`rgb(${glow})`, 'rgba(255,180,90,0.9)', 'rgba(255,110,80,0.75)'] }
      p.move = mergeObj(p.move, { direction: 'top', speed: isMobile ? 0.65 : 1.05 })
      p.opacity = { value: { min: 0.06, max: 0.5 }, animation: { enable: true, speed: 1.2, sync: false } }
      p.size = { value: { min: 0.8, max: isMobile ? 2.2 : 3.0 }, animation: { enable: true, speed: 1.1, sync: false } }
      return base
    }
    case 'bubbles': {
      p.links = mergeObj(p.links, { opacity: 0.08, distance: isMobile ? 160 : 240 })
      p.move = mergeObj(p.move, { direction: 'top', speed: isMobile ? 0.35 : 0.6 })
      p.opacity = { value: { min: 0.06, max: 0.22 }, animation: { enable: true, speed: 0.45, sync: false } }
      p.size = { value: { min: 2.0, max: isMobile ? 5.0 : 7.5 }, animation: { enable: true, speed: 0.6, sync: false } }
      return base
    }
    case 'snow': {
      p.links = mergeObj(p.links, { enable: false })
      p.color = { value: ['rgba(255,255,255,0.85)', `rgba(${glow},0.9)`] }
      p.move = mergeObj(p.move, { direction: 'bottom', speed: isMobile ? 0.55 : 0.95 })
      p.opacity = { value: { min: 0.12, max: 0.55 }, animation: { enable: true, speed: 0.35, sync: false } }
      p.size = { value: { min: 0.9, max: isMobile ? 2.4 : 3.2 }, animation: { enable: true, speed: 0.3, sync: false } }
      return base
    }
    case 'horizonFlow': {
      p.links = mergeObj(p.links, { opacity: 0.12, distance: isMobile ? 170 : 230 })
      p.move = mergeObj(p.move, { direction: 'left', speed: isMobile ? 0.65 : 1.1 })
      p.opacity = { value: { min: 0.08, max: 0.38 }, animation: { enable: true, speed: 0.65, sync: false } }
      return base
    }
    case 'ionStorm': {
      p.number = mergeObj(p.number, { value: Math.max(22, Math.round((isMobile ? 46 : 120) * density)) })
      p.links = mergeObj(p.links, { opacity: 0.28, distance: isMobile ? 115 : 145 })
      p.move = mergeObj(p.move, { speed: isMobile ? 1.1 : 1.85 })
      p.opacity = { value: { min: 0.08, max: 0.6 }, animation: { enable: true, speed: 1.35, sync: false } }
      return base
    }
    case 'microLinks': {
      p.number = mergeObj(p.number, { value: Math.max(22, Math.round((isMobile ? 42 : 120) * density)) })
      p.links = mergeObj(p.links, { opacity: 0.2, distance: isMobile ? 95 : 120 })
      p.size = { value: { min: 0.75, max: isMobile ? 2.0 : 2.4 }, animation: { enable: true, speed: 1.3, sync: false } }
      p.move = mergeObj(p.move, { speed: isMobile ? 0.85 : 1.25 })
      return base
    }
    case 'bigNodes': {
      p.number = mergeObj(p.number, { value: Math.max(14, Math.round((isMobile ? 22 : 54) * density)) })
      p.links = mergeObj(p.links, { opacity: 0.16, distance: isMobile ? 160 : 220 })
      p.size = { value: { min: 2.6, max: isMobile ? 5.4 : 7.8 }, animation: { enable: true, speed: 0.8, sync: false } }
      p.opacity = { value: { min: 0.06, max: 0.24 }, animation: { enable: true, speed: 0.4, sync: false } }
      p.move = mergeObj(p.move, { speed: isMobile ? 0.35 : 0.6 })
      return base
    }
    case 'calmDrift': {
      p.links = mergeObj(p.links, { opacity: 0.12, distance: isMobile ? 150 : 210 })
      p.move = mergeObj(p.move, { speed: isMobile ? 0.25 : 0.4 })
      p.opacity = { value: { min: 0.06, max: 0.22 }, animation: { enable: true, speed: 0.35, sync: false } }
      p.size = { value: { min: 1, max: isMobile ? 2.4 : 3.2 }, animation: { enable: true, speed: 0.5, sync: false } }
      return base
    }
    case 'neonNetwork':
    default:
      return base
  }

}

