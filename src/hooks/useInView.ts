import { useEffect, useState } from 'react'

export function useInView<T extends Element>(
  target: React.RefObject<T | null>,
  options?: IntersectionObserverInit,
) {
  const [inView, setInView] = useState(false)
  const root = options?.root ?? null
  const rootMargin = options?.rootMargin
  const threshold = options?.threshold

  useEffect(() => {
    const el = target.current
    if (!el) return

    const obs = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    }, { root, rootMargin, threshold })

    obs.observe(el)
    return () => obs.disconnect()
  }, [target, root, rootMargin, threshold])

  return inView
}

