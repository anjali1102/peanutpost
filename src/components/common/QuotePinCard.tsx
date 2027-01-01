import { Heart } from 'lucide-react'
import { PeanutIcon, WashiTape } from '@/components/illustrations/EdenArtwork'
import type { QuoteItem } from '@/types/eden'
import { cn } from '@/lib/utils'

interface QuotePinCardProps {
  quote: QuoteItem
  onToggleLike?: (id: string) => void
  compact?: boolean
  className?: string
}

const TONE_STYLES: Record<QuoteItem['tone'], string> = {
  cream: 'bg-[#fdf6e6] border-[#e6d5b8]',
  mint: 'bg-[#e9f2e6] border-[#c8dec4]',
  blush: 'bg-[#fcecef] border-[#ecc9d0]',
}

export function QuotePinCard({
  quote,
  onToggleLike,
  compact = false,
  className,
}: QuotePinCardProps) {
  return (
    <article
      className={cn(
        'relative rounded-xl border shadow-sm transition-transform duration-150 hover:-translate-y-0.5',
        TONE_STYLES[quote.tone],
        compact ? 'p-2.5 pt-3' : 'p-4 pt-5',
        className,
      )}
    >
      {!compact ? (
        <WashiTape
          tone={quote.tone === 'mint' ? 'mint' : quote.tone === 'cream' ? 'gold' : 'pink'}
          className="absolute -top-2 left-1/2 -translate-x-1/2"
        />
      ) : null}

      <p
        className={cn(
          'font-bold leading-snug text-[#4b3633]',
          compact ? 'text-[11px]' : 'text-sm',
        )}
      >
        “{quote.text}”
      </p>

      <div className="mt-2 flex items-center justify-between gap-2">
        <span
          className={cn(
            'font-medium text-[#7c655f]',
            compact ? 'text-[10px]' : 'text-xs',
          )}
        >
          — {quote.author}
        </span>

        {!compact ? (
          <div className="flex items-center gap-1.5">
            {onToggleLike ? (
              <button
                type="button"
                onClick={() => onToggleLike(quote.id)}
                aria-label={quote.liked ? 'Unlike quote' : 'Like quote'}
                className={cn(
                  'rounded-full p-1 transition-colors',
                  quote.liked
                    ? 'text-[#d9616c]'
                    : 'text-[#bfa9a2] hover:text-[#d9616c]',
                )}
              >
                <Heart
                  className="h-3.5 w-3.5"
                  fill={quote.liked ? 'currentColor' : 'none'}
                />
              </button>
            ) : null}
            <PeanutIcon className="h-6 w-6 opacity-90" />
          </div>
        ) : null}
      </div>
    </article>
  )
}
