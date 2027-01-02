import { Heart } from 'lucide-react'
import {
  InkStamp,
  OperativeAvatar,
  PeanutIcon,
  PushPin,
} from '@/components/illustrations/EdenArtwork'
import { STATUS_META } from '@/data/seed'
import type { Mission } from '@/types/eden'
import { cn } from '@/lib/utils'

interface MissionStampCardProps {
  mission: Mission
  onToggleLike?: (id: string) => void
  onCycleStatus?: (id: string) => void
  interactive?: boolean
  className?: string
}

export function MissionStampCard({
  mission,
  onToggleLike,
  onCycleStatus,
  interactive = true,
  className,
}: MissionStampCardProps) {
  const statusMeta = STATUS_META[mission.status]

  return (
    <article
      className={cn(
        'stamp-card group rounded-xl p-4 pt-5 transition-transform duration-150',
        interactive && 'hover:-translate-y-0.5',
        className,
      )}
    >
      {/* Top pushpin */}
      <PushPin
        color={mission.pinColor}
        className="absolute -top-3.5 left-1/2 h-7 w-7 -translate-x-1/2"
      />

      {/* Status pill (clickable to cycle status when interactive) */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={!interactive || !onCycleStatus}
          onClick={() => onCycleStatus?.(mission.id)}
          title={interactive ? 'Click to cycle mission status' : undefined}
          className={cn(
            'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide transition-opacity',
            statusMeta.badgeBg,
            statusMeta.badgeText,
            interactive && onCycleStatus ? 'cursor-pointer hover:opacity-85' : 'cursor-default',
          )}
        >
          <span>{statusMeta.label}</span>
          <span className="opacity-70">|</span>
          <span>{statusMeta.jpLabel}</span>
        </button>

        <span className="text-[10px] font-semibold text-[#9a847e]">
          #{mission.codeNumber}
        </span>
      </div>

      {/* Mission Title & Description */}
      <h3 className="text-base font-bold leading-snug text-[#4b3633]">
        {mission.title || 'Untitled Mission'}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#725c57]">
        {mission.description || 'Describe the mission details...'}
      </p>

      {/* Optional attached daily quote */}
      {mission.attachQuote && mission.quoteText ? (
        <div className="mt-2.5 rounded-lg border border-dashed border-[#e2cec1] bg-[#faf3e9] px-2.5 py-1.5 text-[11px] italic text-[#6d544f]">
          “{mission.quoteText}”
        </div>
      ) : null}

      {/* Footer: Operative, Heart & Peanut/Stamp */}
      <div className="mt-4 flex items-end justify-between gap-2">
        <div className="flex items-center gap-2">
          <OperativeAvatar operative={mission.operative} className="h-7 w-7" />
          <button
            type="button"
            disabled={!interactive || !onToggleLike}
            onClick={() => onToggleLike?.(mission.id)}
            aria-label={mission.liked ? 'Unlike mission' : 'Like mission'}
            className={cn(
              'inline-flex items-center justify-center rounded-full p-1 transition-colors',
              mission.liked
                ? 'text-[#d9616c]'
                : 'text-[#bfa9a2] hover:text-[#d9616c]',
              !interactive && 'pointer-events-none',
            )}
          >
            <Heart
              className="h-4 w-4"
              fill={mission.liked ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {mission.status === 'peanuts_secured' ? (
            <InkStamp
              text={statusMeta.stampText}
              color={statusMeta.stampColor}
              className="scale-90"
            />
          ) : null}
          <PeanutIcon className="h-7 w-7 opacity-90" />
        </div>
      </div>
    </article>
  )
}
