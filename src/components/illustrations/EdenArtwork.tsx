import type { OperativeId } from '@/types/eden'
import { cn } from '@/lib/utils'

export function PeanutIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={cn('inline-block shrink-0', className)}
      aria-hidden="true"
    >
      <g transform="rotate(-24 24 24)">
        <path
          d="M24 6C18.5 6 15 10.2 15.6 15.2C16 18.2 17.5 20.5 17.5 24C17.5 27.5 16 29.8 15.6 32.8C15 37.8 18.5 42 24 42C29.5 42 33 37.8 32.4 32.8C32 29.8 30.5 27.5 30.5 24C30.5 20.5 32 18.2 32.4 15.2C33 10.2 29.5 6 24 6Z"
          fill="#E8C28B"
          stroke="#7A5638"
          strokeWidth="2.2"
        />
        <path
          d="M20 12C22 14 26 14 28 12M19.5 18.5C22.5 20 25.5 20 28.5 18.5M19.5 29.5C22.5 28 25.5 28 28.5 29.5M20 35.5C22 33.5 26 33.5 28 35.5"
          stroke="#B58852"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M24 10V38"
          stroke="#C89B62"
          strokeWidth="1.2"
          strokeDasharray="2 3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

export function SakuraFlower({
  className,
  opacity = 0.85,
}: {
  className?: string
  opacity?: number
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn('inline-block shrink-0', className)}
      style={{ opacity }}
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 20 20)`}>
          <path
            d="M20 19C16 14 14.5 8 18 5.5C19.3 4.6 20 6.8 20 6.8C20 6.8 20.7 4.6 22 5.5C25.5 8 24 14 20 19Z"
            fill="#FAD0D7"
            stroke="#DF9AA6"
            strokeWidth="1"
          />
        </g>
      ))}
      <circle cx="20" cy="20" r="3" fill="#F6DF96" />
    </svg>
  )
}

export function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn('inline-block shrink-0', className)}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
        fill="#F4D37C"
        stroke="#D2A748"
        strokeWidth="1"
      />
    </svg>
  )
}

const PIN_PALETTES = {
  pink: { head: '#EE8C98', highlight: '#FAD3D8', shadow: '#B55B67' },
  gold: { head: '#E6BD63', highlight: '#FAEBBE', shadow: '#A88232' },
  mint: { head: '#8CC29B', highlight: '#CBEAD2', shadow: '#548763' },
  rose: { head: '#DE7B86', highlight: '#F6C7CC', shadow: '#A14954' },
}

export function PushPin({
  color = 'pink',
  className,
}: {
  color?: 'pink' | 'gold' | 'mint' | 'rose'
  className?: string
}) {
  const palette = PIN_PALETTES[color]
  return (
    <svg
      viewBox="0 0 28 32"
      fill="none"
      className={cn('pointer-events-none drop-shadow-sm', className)}
      aria-hidden="true"
    >
      <ellipse cx="14" cy="26" rx="5" ry="2.2" fill="rgba(75,54,51,0.16)" />
      <path d="M14 15L14 25" stroke="#8C7B76" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="14" cy="10" r="7.5" fill={palette.head} stroke={palette.shadow} strokeWidth="1.5" />
      <circle cx="11.5" cy="7.5" r="2.6" fill={palette.highlight} />
    </svg>
  )
}

export function WashiTape({
  tone = 'pink',
  className,
}: {
  tone?: 'pink' | 'mint' | 'gold'
  className?: string
}) {
  const fills = {
    pink: 'bg-[#f4c6cc]/80 border-[#e4aeb6]',
    mint: 'bg-[#cde2cb]/80 border-[#b2cfb0]',
    gold: 'bg-[#f3dfb0]/80 border-[#dfc48a]',
  }
  return (
    <div
      className={cn(
        'pointer-events-none h-4 w-20 -rotate-2 border-x border-dashed shadow-xs',
        fills[tone],
        className,
      )}
      aria-hidden="true"
    />
  )
}

export function InkStamp({
  text,
  subtext,
  color = '#d17884',
  className,
}: {
  text: string
  subtext?: string
  color?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'inline-flex flex-col items-center justify-center rounded-md border-2 px-2 py-0.5 text-center font-bold tracking-tight select-none',
        '-rotate-6 opacity-85',
        className,
      )}
      style={{
        borderColor: color,
        color,
        backgroundColor: 'rgba(255,255,255,0.45)',
      }}
    >
      <span className="text-[10px] leading-tight">{text}</span>
      {subtext ? (
        <span className="text-[8px] font-semibold uppercase tracking-wider leading-tight">
          {subtext}
        </span>
      ) : null}
    </div>
  )
}

export function AnyaPortrait({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={cn('shrink-0', className)}
      aria-label="Anya Forger operative illustration"
    >
      {/* Circular pastel frame */}
      <circle cx="90" cy="90" r="82" fill="#FFF8F4" stroke="#EAB8BE" strokeWidth="3" />
      <circle cx="90" cy="90" r="74" fill="#FDEEEF" />

      {/* Hair back */}
      <path
        d="M42 94C40 58 60 36 90 36C120 36 140 58 138 94C137 112 128 124 122 128H58C52 124 43 112 42 94Z"
        fill="#F3A8B5"
        stroke="#7D4A4E"
        strokeWidth="2.4"
      />

      {/* Hair horns */}
      <path
        d="M52 54L41 37L62 43Z"
        fill="#3F3238"
        stroke="#2C2227"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M128 54L139 37L118 43Z"
        fill="#3F3238"
        stroke="#2C2227"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Eden uniform shoulders */}
      <path
        d="M50 154C52 132 68 122 90 122C112 122 128 132 130 154"
        fill="#3B3540"
        stroke="#2B252E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Gold trim & red ribbon */}
      <path d="M74 124L90 138L106 124" fill="#FFFDF9" stroke="#E3BC67" strokeWidth="2" />
      <path d="M84 134L90 142L96 134L90 130Z" fill="#D96873" />

      {/* Face */}
      <ellipse cx="90" cy="88" rx="34" ry="31" fill="#FFE8DC" stroke="#7D4A4E" strokeWidth="2.2" />

      {/* Bangs */}
      <path
        d="M55 76C58 52 72 44 90 44C108 44 122 52 125 76C116 68 109 73 103 77C97 70 92 70 86 77C80 71 74 69 67 76C62 72 58 73 55 76Z"
        fill="#F5B2BE"
        stroke="#7D4A4E"
        strokeWidth="2"
      />

      {/* Eyes */}
      <ellipse cx="74" cy="90" rx="6.5" ry="7.5" fill="#5D9B76" stroke="#3D2B2C" strokeWidth="1.8" />
      <ellipse cx="106" cy="90" rx="6.5" ry="7.5" fill="#5D9B76" stroke="#3D2B2C" strokeWidth="1.8" />
      <circle cx="72" cy="87.5" r="2.3" fill="#FFFFFF" />
      <circle cx="104" cy="87.5" r="2.3" fill="#FFFFFF" />
      <circle cx="76" cy="92.5" r="1.2" fill="#FFFFFF" />
      <circle cx="108" cy="92.5" r="1.2" fill="#FFFFFF" />

      {/* Blush & smile */}
      <ellipse cx="64" cy="99" rx="5.5" ry="3" fill="#F7A6B2" opacity="0.7" />
      <ellipse cx="116" cy="99" rx="5.5" ry="3" fill="#F7A6B2" opacity="0.7" />
      <path
        d="M84 102C86.5 106 93.5 106 96 102"
        stroke="#7D4A4E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Peanut held in hand */}
      <g transform="translate(106 116) rotate(18)">
        <path
          d="M12 2C8 2 6 5 6.5 8.5C6.8 10.5 7.8 12 7.8 14C7.8 16 6.8 17.5 6.5 19.5C6 23 8 26 12 26C16 26 18 23 17.5 19.5C17.2 17.5 16.2 16 16.2 14C16.2 12 17.2 10.5 17.5 8.5C18 5 16 2 12 2Z"
          fill="#E8C28B"
          stroke="#7A5638"
          strokeWidth="2"
        />
      </g>
    </svg>
  )
}

export function OperativeAvatar({
  operative,
  className,
}: {
  operative: OperativeId
  className?: string
}) {
  if (operative === 'loid') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={cn('shrink-0', className)} aria-label="Loid">
        <circle cx="20" cy="20" r="19" fill="#E6EFE5" stroke="#8FB08D" strokeWidth="1.8" />
        <path d="M11 35C12 28 16 26 20 26C24 26 28 28 29 35" fill="#4C6453" />
        <circle cx="20" cy="18" r="8" fill="#FFE8DA" stroke="#6B534B" strokeWidth="1.4" />
        <path d="M12 16C12 10 17 8 21 8C26 8 29 12 28 17C25 13 18 13 12 16Z" fill="#E8CA7A" />
        <circle cx="17" cy="18.5" r="1.2" fill="#4A6475" />
        <circle cx="23" cy="18.5" r="1.2" fill="#4A6475" />
      </svg>
    )
  }

  if (operative === 'yor') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={cn('shrink-0', className)} aria-label="Yor">
        <circle cx="20" cy="20" r="19" fill="#FBE5E7" stroke="#D98B93" strokeWidth="1.8" />
        <path d="M10 35C11 28 15 26 20 26C25 26 29 28 30 35" fill="#3B3135" />
        <path d="M11 18C11 11 15 8 20 8C25 8 29 11 29 18V27H11V18Z" fill="#362C30" />
        <circle cx="20" cy="18.5" r="7.5" fill="#FFE9DE" stroke="#6B534B" strokeWidth="1.4" />
        <path d="M13 15C16 12 24 12 27 15" stroke="#D8B05B" strokeWidth="2" strokeLinecap="round" />
        <circle cx="17.5" cy="19" r="1.2" fill="#B54954" />
        <circle cx="22.5" cy="19" r="1.2" fill="#B54954" />
      </svg>
    )
  }

  if (operative === 'bond') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={cn('shrink-0', className)} aria-label="Bond">
        <circle cx="20" cy="20" r="19" fill="#F6EFE6" stroke="#C7B198" strokeWidth="1.8" />
        <circle cx="20" cy="21" r="10.5" fill="#FFFFFF" stroke="#8C7A6B" strokeWidth="1.5" />
        <ellipse cx="11.5" cy="19" rx="3" ry="5.5" fill="#EFE8E0" stroke="#8C7A6B" strokeWidth="1.3" />
        <ellipse cx="28.5" cy="19" rx="3" ry="5.5" fill="#EFE8E0" stroke="#8C7A6B" strokeWidth="1.3" />
        <circle cx="16.5" cy="19.5" r="1.3" fill="#4B3633" />
        <circle cx="23.5" cy="19.5" r="1.3" fill="#4B3633" />
        <ellipse cx="20" cy="23" rx="2" ry="1.4" fill="#4B3633" />
        <path d="M14 29H26" stroke="#4D4542" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )
  }

  // Anya
  return (
    <svg viewBox="0 0 40 40" fill="none" className={cn('shrink-0', className)} aria-label="Anya">
      <circle cx="20" cy="20" r="19" fill="#FDE6EB" stroke="#E793A2" strokeWidth="1.8" />
      <path d="M12 13L9 8L15 10Z" fill="#3B3036" />
      <path d="M28 13L31 8L25 10Z" fill="#3B3036" />
      <circle cx="20" cy="20" r="9.5" fill="#F4AEBC" />
      <circle cx="20" cy="20.5" r="7.5" fill="#FFE8DC" stroke="#7A4C50" strokeWidth="1.3" />
      <path d="M13 17C15 12 25 12 27 17" fill="#F4AEBC" />
      <circle cx="17.2" cy="20.5" r="1.3" fill="#5D9B76" />
      <circle cx="22.8" cy="20.5" r="1.3" fill="#5D9B76" />
    </svg>
  )
}

export function SpiralRingSpine() {
  return (
    <div className="flex flex-col justify-between py-4 select-none" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => (
        <div key={i} className="flex items-center">
          <div className="h-3 w-5 rounded-full border-2 border-[#a79285] bg-gradient-to-r from-[#ede3d8] to-[#cbbab0] shadow-xs" />
        </div>
      ))}
    </div>
  )
}
