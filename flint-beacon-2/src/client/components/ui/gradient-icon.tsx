'use client'

import { useEffect, useRef, useId, useMemo } from 'react'
import type { TablerIcon } from '@tabler/icons-react'
import { cn } from '@/lib/utils'

interface GradientIconProps {
  icon: TablerIcon
  from: string
  to: string
  size?: number
  strokeWidth?: number
  className?: string
}

/**
 * Renders a Tabler icon with a diagonal gradient stroke.
 * Injects an SVG <linearGradient> def into the rendered icon SVG
 * and overrides child stroke colors to use it.
 */
export function GradientIcon({
  icon: Icon,
  from,
  to,
  size = 18,
  strokeWidth = 1.75,
  className,
}: GradientIconProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reactId = useId()
  const id = useMemo(() => `gi${reactId.replace(/:/g, '')}`, [reactId])

  useEffect(() => {
    const svg = ref.current?.querySelector('svg')
    if (!svg) return

    const ns = 'http://www.w3.org/2000/svg'
    const defs = document.createElementNS(ns, 'defs')
    const grad = document.createElementNS(ns, 'linearGradient')
    grad.setAttribute('id', id)
    grad.setAttribute('gradientUnits', 'userSpaceOnUse')
    grad.setAttribute('x1', '0')
    grad.setAttribute('y1', '0')
    grad.setAttribute('x2', '24')
    grad.setAttribute('y2', '24')

    const s1 = document.createElementNS(ns, 'stop')
    s1.setAttribute('offset', '0%')
    s1.setAttribute('stop-color', from)
    const s2 = document.createElementNS(ns, 'stop')
    s2.setAttribute('offset', '100%')
    s2.setAttribute('stop-color', to)

    grad.append(s1, s2)
    defs.append(grad)
    svg.prepend(defs)

    svg.querySelectorAll('path, line, circle, polyline, rect').forEach((el) => {
      el.setAttribute('stroke', `url(#${id})`)
    })

    return () => {
      defs.remove()
    }
  }, [id, from, to])

  return (
    <span ref={ref} className={cn('inline-flex flex-shrink-0', className)}>
      <Icon size={size} stroke={strokeWidth} />
    </span>
  )
}
