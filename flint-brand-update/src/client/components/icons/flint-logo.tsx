/**
 * Flint spark mark — inline SVG traced from public/images/flint-logo.png.
 * 6 rounded-cap strokes radiating from center at 60 degree intervals.
 * Color inherits from currentColor so it works with Tailwind text-* utilities.
 */

interface FlintLogoProps {
  /** Render size in px (width & height). @default 20 */
  size?: number
  className?: string
}

export function FlintLogo({ size = 20, className }: FlintLogoProps) {
  // Center = 12, inner radius = 3, outer radius = 9.5
  // 6 rays at 0, 60, 120, 180, 240, 300 degrees from 12-o'clock
  const c = 12
  const ri = 3
  const ro = 9.5
  const angles = [0, 60, 120, 180, 240, 300]

  const lines = angles.map((deg) => {
    const rad = (deg * Math.PI) / 180
    return {
      x1: +(c + ri * Math.sin(rad)).toFixed(2),
      y1: +(c - ri * Math.cos(rad)).toFixed(2),
      x2: +(c + ro * Math.sin(rad)).toFixed(2),
      y2: +(c - ro * Math.cos(rad)).toFixed(2),
    }
  })

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth={3.2} strokeLinecap="round">
        {lines.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
        ))}
      </g>
    </svg>
  )
}
