import { useState } from 'react'
import { Check, Paperclip, Search } from 'lucide-react'
import {
  InkStamp,
  OperativeAvatar,
  SakuraFlower,
  SpiralRingSpine,
} from '@/components/illustrations/EdenArtwork'
import { OPERATIVES, PRIORITY_META, STATUS_META } from '@/data/seed'
import type { Mission, MissionStatus } from '@/types/eden'
import { cn } from '@/lib/utils'

interface AllMissionsBinderProps {
  missions: Mission[]
  onCycleStatus: (id: string) => void
}

type BinderFilter = 'all' | MissionStatus | 'anya'

const FILTER_PILLS: {
  id: BinderFilter
  label: string
  jpLabel: string
  activeBg: string
  tabColor: string
}[] = [
  {
    id: 'all',
    label: 'All',
    jpLabel: 'すべて',
    activeBg: 'bg-[#f4e4d6] text-[#4b3633] border-[#d6beaa]',
    tabColor: 'bg-[#efe1d2] text-[#4b3633]',
  },
  {
    id: 'waku_waku',
    label: 'Waku Waku',
    jpLabel: 'わくわく',
    activeBg: 'bg-[#fbe4e7] text-[#8c3f49] border-[#e7b8bf]',
    tabColor: 'bg-[#f8d7dc] text-[#7a3740]',
  },
  {
    id: 'classified',
    label: 'Classified',
    jpLabel: '機密',
    activeBg: 'bg-[#f7e5be] text-[#7d5a20] border-[#e0c383]',
    tabColor: 'bg-[#f5dfae] text-[#6d4f1c]',
  },
  {
    id: 'peanuts_secured',
    label: 'Completed',
    jpLabel: '完了',
    activeBg: 'bg-[#d5e8d4] text-[#355a36] border-[#a8cca7]',
    tabColor: 'bg-[#cde3cc] text-[#2f5230]',
  },
]

const RIGHT_TABS: { id: BinderFilter; label: string; colorClass: string }[] = [
  { id: 'all', label: 'All', colorClass: 'bg-[#efe1d2] text-[#4b3633]' },
  { id: 'waku_waku', label: 'Waku Waku', colorClass: 'bg-[#f8d7dc] text-[#7a3740]' },
  { id: 'classified', label: 'Classified', colorClass: 'bg-[#f5dfae] text-[#6d4f1c]' },
  { id: 'peanuts_secured', label: 'Completed', colorClass: 'bg-[#cde3cc] text-[#2f5230]' },
  { id: 'anya', label: 'Anya', colorClass: 'bg-[#f5c7d0] text-[#732d39]' },
]

export function AllMissionsBinder({
  missions,
  onCycleStatus,
}: AllMissionsBinderProps) {
  const [filter, setFilter] = useState<BinderFilter>('all')
  const [localSearch, setLocalSearch] = useState('')

  const query = localSearch.trim().toLowerCase()
  const filteredMissions = missions.filter((m) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'anya'
          ? m.operative === 'anya'
          : m.status === filter

    const matchesQuery =
      !query ||
      m.title.toLowerCase().includes(query) ||
      m.jpSubtitle.toLowerCase().includes(query) ||
      m.description.toLowerCase().includes(query) ||
      `#${m.codeNumber}`.includes(query)

    return matchesFilter && matchesQuery
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="relative flex items-stretch">
        {/* Spiral Wire Spine on Left */}
        <div className="z-20 -mr-2.5 hidden sm:flex">
          <SpiralRingSpine />
        </div>

        {/* Main Binder Page */}
        <div className="relative flex-1 rounded-2xl border-2 border-[#dcc8ba] bg-[#fbf6ee] p-5 shadow-md sm:p-6">
          {/* Paperclip top-right */}
          <div className="pointer-events-none absolute -top-3 right-8 rotate-12 text-[#b89f93]">
            <Paperclip className="h-7 w-7" />
          </div>

          {/* Binder Header */}
          <div className="border-b border-[#e4d5c8] pb-4">
            <h2 className="text-lg font-extrabold tracking-tight text-[#4b3633] sm:text-xl">
              EDEN BOARD <span className="mx-1 text-[#bfa89d]">|</span> All Missions{' '}
              <span className="text-sm font-semibold text-[#87706a]">
                (ミッション一覧)
              </span>
            </h2>

            {/* Filter pills + search */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {FILTER_PILLS.map((pill) => {
                  const isActive = filter === pill.id
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setFilter(pill.id)}
                      className={cn(
                        'rounded-full border px-3 py-1 text-xs font-bold transition-all',
                        isActive
                          ? pill.activeBg
                          : 'border-[#e3d5c9] bg-white/80 text-[#725b56] hover:bg-[#f4ebe0]',
                      )}
                    >
                      {pill.label}{' '}
                      <span className="opacity-75">{pill.jpLabel}</span>
                    </button>
                  )
                })}
              </div>

              <label className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9b847e]" />
                <input
                  type="search"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Mission search... / 検索"
                  className="h-8 w-52 rounded-lg border border-[#dfd0c4] bg-white pl-8 pr-3 text-xs text-[#4b3633] placeholder:text-[#a8928c] focus:border-[#e28f96] focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* 3-Column Bento Grid of Ruled Paper Cards */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredMissions.map((mission) => {
              const op = OPERATIVES[mission.operative]
              const statusMeta = STATUS_META[mission.status]
              const priorityMeta = PRIORITY_META[mission.priority]
              const isDone = mission.status === 'peanuts_secured'

              return (
                <article
                  key={mission.id}
                  className="ruled-paper relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#e0cfc3] p-4 shadow-xs transition-transform hover:-translate-y-0.5"
                >
                  {/* Subtle sakura watermark */}
                  <SakuraFlower
                    className="pointer-events-none absolute right-2 top-2 h-11 w-11"
                    opacity={0.28}
                  />

                  <div>
                    <div className="text-[11px] font-bold text-[#8a736d]">
                      Mission #{mission.codeNumber}
                    </div>
                    <h3 className="mt-0.5 text-base font-extrabold text-[#4b3633]">
                      {mission.title}
                    </h3>
                    <p className="text-xs font-medium text-[#87706a]">
                      {mission.jpSubtitle}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <OperativeAvatar operative={mission.operative} className="h-6 w-6" />
                      <span className="text-xs font-bold text-[#5d4642]">
                        {op.name}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-2 pt-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6a544f]">
                        <span
                          className={cn('h-2 w-2 rounded-full', priorityMeta.dotColor)}
                        />
                        <span>Priority: {priorityMeta.label}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onCycleStatus(mission.id)}
                        title="Toggle mission status"
                        className={cn(
                          'mt-2 inline-flex h-5 w-5 items-center justify-center rounded border transition-colors',
                          isDone
                            ? 'border-[#74a875] bg-[#d5e8d4] text-[#355a36]'
                            : 'border-[#cbb8ab] bg-white text-transparent hover:border-[#e28f96]',
                        )}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </button>
                    </div>

                    <InkStamp
                      text={statusMeta.stampText}
                      subtext={statusMeta.stampSubtext}
                      color={statusMeta.stampColor}
                    />
                  </div>
                </article>
              )
            })}
          </div>

          {filteredMissions.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#dcc8ba] bg-white/60 p-8 text-center text-sm text-[#8a726c]">
              No missions found for this binder tab.
            </div>
          ) : null}
        </div>

        {/* Right-edge Colored Binder Index Tabs */}
        <div className="hidden flex-col gap-2 py-8 md:flex" aria-label="Binder index tabs">
          {RIGHT_TABS.map((tab) => {
            const isActive = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                style={{ writingMode: 'vertical-rl' }}
                className={cn(
                  'rounded-r-lg border border-l-0 border-[#d6c2b4] px-1.5 py-3 text-[11px] font-bold tracking-wide shadow-xs transition-transform',
                  tab.colorClass,
                  isActive ? 'translate-x-1 font-extrabold' : 'opacity-80 hover:opacity-100',
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
