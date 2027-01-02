import { Download, X } from 'lucide-react'
import { QuotePinCard } from '@/components/common/QuotePinCard'
import {
  InkStamp,
  OperativeAvatar,
  PeanutIcon,
} from '@/components/illustrations/EdenArtwork'
import type { OperativeProfile, QuoteItem } from '@/types/eden'

interface OperativeProgressItem {
  operative: OperativeProfile
  total: number
  completed: number
  percentage: number
}

interface EdenVaultDrawerProps {
  isOpen: boolean
  operativeProgress: OperativeProgressItem[]
  quotes: QuoteItem[]
  wakuWakuCount: number
  peanutsSecuredCount: number
  onClose: () => void
  onExportStats: () => void
}

function CircularProgressAvatar({
  operative,
  percentage,
}: {
  operative: OperativeProfile
  percentage: number
}) {
  const radius = 24
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative flex h-14 w-14 items-center justify-center">
        <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            stroke="#ece0d5"
            strokeWidth="4"
          />
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            stroke={operative.ringColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300"
          />
        </svg>
        <OperativeAvatar operative={operative.id} className="absolute h-9 w-9" />
      </div>
      <span className="text-xs font-extrabold text-[#4b3633]">
        {percentage}%
      </span>
    </div>
  )
}

export function EdenVaultDrawer({
  isOpen,
  operativeProgress,
  quotes,
  wakuWakuCount,
  peanutsSecuredCount,
  onClose,
  onExportStats,
}: EdenVaultDrawerProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#3a2a27]/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Eden Vault & Analytics"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l-2 border-[#dfc9bc] bg-[#fdfaf5] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-start justify-between border-b border-[#e5d5c8] px-5 py-4">
          <div>
            <h2 className="text-base font-extrabold tracking-wide text-[#4b3633]">
              EDEN VAULT &amp; ANALYTICS
            </h2>
            <p className="text-xs font-medium text-[#8a726c]">エデン保管庫</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Eden Vault drawer"
            className="rounded-lg p-1.5 text-[#7e6762] transition-colors hover:bg-[#fbe6e8] hover:text-[#4b3633]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* Completion Progress */}
          <section>
            <h3 className="mb-3 text-xs font-extrabold tracking-wide text-[#5d4642]">
              Completion Progress / 達成率
            </h3>
            <div className="grid grid-cols-4 gap-2 rounded-xl border border-[#e5d5c8] bg-[#faf4ea] p-3">
              {operativeProgress.map((item) => (
                <CircularProgressAvatar
                  key={item.operative.id}
                  operative={item.operative}
                  percentage={item.percentage}
                />
              ))}
            </div>
          </section>

          {/* Quote Collection */}
          <section>
            <h3 className="mb-3 text-xs font-extrabold tracking-wide text-[#5d4642]">
              Quote Collection / 名言コレクション
            </h3>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {quotes.slice(0, 6).map((quote) => (
                <QuotePinCard key={quote.id} quote={quote} compact />
              ))}
            </div>
          </section>

          {/* Stamps Awarded */}
          <section>
            <h3 className="mb-3 text-xs font-extrabold tracking-wide text-[#5d4642]">
              Stamps Awarded / 獲得スタンプ
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center justify-between rounded-xl border border-[#e5d5c8] bg-white p-3">
                <InkStamp text="Waku Waku" subtext="わくわく" color="#d17884" />
                <span className="text-sm font-extrabold text-[#4b3633]">
                  ×{wakuWakuCount}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#e5d5c8] bg-white p-3">
                <div className="flex items-center gap-1.5">
                  <PeanutIcon className="h-6 w-6" />
                  <span className="text-[11px] font-bold text-[#3c5e3b]">
                    Peanuts Secured
                  </span>
                </div>
                <span className="text-sm font-extrabold text-[#4b3633]">
                  ×{peanutsSecuredCount}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Export CTA */}
        <div className="border-t border-[#e5d5c8] bg-[#faf4ea] p-4">
          <button
            type="button"
            onClick={onExportStats}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#b96b73] bg-gradient-to-b from-[#eb9ca4] to-[#df868f] text-xs font-extrabold tracking-wide text-white shadow-xs transition-all hover:brightness-105"
          >
            <Download className="h-4 w-4" />
            <span>Export Board Stats ★ データ出力</span>
          </button>
        </div>
      </div>
    </div>
  )
}
