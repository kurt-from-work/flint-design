/* ── Chilton Preparatory School Crest ── */

interface ChiltonCrestProps {
  size?: 'sm' | 'md'
  className?: string
}

export function ChiltonCrest({ size = 'sm', className }: ChiltonCrestProps) {
  const px = size === 'sm' ? 24 : 40

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Chilton Preparatory School"
    >
      {/* Shield shape */}
      <path
        d="M32 2L6 14v20c0 16 12 24 26 28 14-4 26-12 26-28V14L32 2z"
        fill="#1B2B5A"
        stroke="#C5A55A"
        strokeWidth="2"
      />
      {/* Inner border */}
      <path
        d="M32 7L11 17v16c0 13.5 10 20.5 21 24 11-3.5 21-10.5 21-24V17L32 7z"
        fill="none"
        stroke="#C5A55A"
        strokeWidth="0.75"
        opacity="0.6"
      />
      {/* Torch/flame */}
      <path
        d="M32 14c-1.5 3-3 5-3 8 0 3 1.5 4 3 4s3-1 3-4c0-3-1.5-5-3-8z"
        fill="#C5A55A"
      />
      {/* Torch handle */}
      <rect x="31" y="26" width="2" height="8" rx="1" fill="#C5A55A" />
      {/* Book shape */}
      <path
        d="M24 36h16v10c0 1-1 2-2 2H26c-1 0-2-1-2-2V36z"
        fill="#C5A55A"
        opacity="0.2"
        stroke="#C5A55A"
        strokeWidth="0.75"
      />
      <line x1="32" y1="36" x2="32" y2="48" stroke="#C5A55A" strokeWidth="0.75" />
      {/* CP monogram */}
      <text
        x="32"
        y="44"
        textAnchor="middle"
        fill="#C5A55A"
        fontSize="7"
        fontWeight="700"
        fontFamily="Georgia, serif"
        letterSpacing="1"
      >
        CP
      </text>
    </svg>
  )
}
