import { MissionStampCard } from '@/components/common/MissionStampCard'
import { QuotePinCard } from '@/components/common/QuotePinCard'
import { PeanutIcon } from '@/components/illustrations/EdenArtwork'
import type { Mission, QuoteItem } from '@/types/eden'

interface HomeBoardProps {
  missions: Mission[]
  quotes: QuoteItem[]
  securedCount: number
  totalCount: number
  securedPercentage: number
  searchQuery: string
  onToggleMissionLike: (id: string) => void
  onCycleMissionStatus: (id: string) => void
  onToggleQuoteLike: (id: string) => void
}

type BoardItem =
  | { kind: 'mission'; data: Mission }
  | { kind: 'quote'; data: QuoteItem }

export function HomeBoard({
  missions,
  quotes,
  securedCount,
  totalCount,
  securedPercentage,
  searchQuery,
  onToggleMissionLike,
  onCycleMissionStatus,
  onToggleQuoteLike,
}: HomeBoardProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredMissions = missions.filter(
    (m) =>
      !normalizedQuery ||
      m.title.toLowerCase().includes(normalizedQuery) ||
      m.description.toLowerCase().includes(normalizedQuery) ||
      m.operative.toLowerCase().includes(normalizedQuery),
  )

  const pinnedQuotes = quotes.filter(
    (q) =>
      q.pinnedOnHome &&
      (!normalizedQuery ||
        q.text.toLowerCase().includes(normalizedQuery) ||
        q.author.toLowerCase().includes(normalizedQuery)),
  )

  // Interleave quote cards into the Pinterest masonry grid
  const boardItems: BoardItem[] = []
  let quoteIndex = 0
  filteredMissions.forEach((mission, idx) => {
    boardItems.push({ kind: 'mission', data: mission })
    if ((idx === 1 || idx === 3) && quoteIndex < pinnedQuotes.length) {
      boardItems.push({ kind: 'quote', data: pinnedQuotes[quoteIndex] })
      quoteIndex += 1
    }
  })
  while (quoteIndex < pinnedQuotes.length) {
    boardItems.push({ kind: 'quote', data: pinnedQuotes[quoteIndex] })
    quoteIndex += 1
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Header Row */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold tracking-tight text-[#4b3633]">
          Home Board
        </h2>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#e3d2c4] bg-[#fdfbf7] px-3.5 py-1.5 text-xs font-bold text-[#5a423e] shadow-xs">
          <PeanutIcon className="h-5 w-5" />
          <span>
            Peanuts Secured: {securedCount}/{totalCount} ({securedPercentage}%)
          </span>
        </div>
      </div>

      {/* Pinterest Masonry Grid */}
      {boardItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#dcc9bc] bg-[#fdfbf7]/80 p-10 text-center text-sm text-[#8a726c]">
          No pinned missions or quotes match “{searchQuery}”.
        </div>
      ) : (
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {boardItems.map((item) => (
            <div key={item.data.id} className="break-inside-avoid pt-2">
              {item.kind === 'mission' ? (
                <MissionStampCard
                  mission={item.data}
                  onToggleLike={onToggleMissionLike}
                  onCycleStatus={onCycleMissionStatus}
                />
              ) : (
                <QuotePinCard
                  quote={item.data}
                  onToggleLike={onToggleQuoteLike}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
