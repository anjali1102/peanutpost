import { useActionState, useState } from 'react'
import { Check, Star } from 'lucide-react'
import { MissionStampCard } from '@/components/common/MissionStampCard'
import { OperativeAvatar } from '@/components/illustrations/EdenArtwork'
import { DAILY_QUOTES, OPERATIVE_LIST } from '@/data/seed'
import type { NewMissionInput } from '@/hooks/useEdenBoard'
import type {
  Mission,
  MissionPriority,
  MissionStatus,
  OperativeId,
} from '@/types/eden'
import { cn } from '@/lib/utils'

interface AddMissionStudioProps {
  onCreateMission: (input: NewMissionInput) => void
  onSavedNavigate: () => void
}

interface FormState {
  error: string | null
  savedTitle: string | null
}

const STATUS_OPTIONS: { id: MissionStatus; label: string }[] = [
  { id: 'waku_waku', label: 'Waku Waku' },
  { id: 'classified', label: 'Classified' },
  { id: 'peanuts_secured', label: 'Peanuts Secured' },
]

const PRIORITY_OPTIONS: { id: MissionPriority; label: string }[] = [
  { id: 'low', label: 'Low' },
  { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High' },
]

export function AddMissionStudio({
  onCreateMission,
  onSavedNavigate,
}: AddMissionStudioProps) {
  const [title, setTitle] = useState('Practice Piano')
  const [description, setDescription] = useState('Anya must get Stella Star!')
  const [operative, setOperative] = useState<OperativeId>('anya')
  const [status, setStatus] = useState<MissionStatus>('waku_waku')
  const [priority, setPriority] = useState<MissionPriority>('medium')
  const [attachQuote, setAttachQuote] = useState(false)

  const [state, submitAction, isPending] = useActionState(
    async (): Promise<FormState> => {
      if (!title.trim()) {
        return { error: 'Mission title is required.', savedTitle: null }
      }
      if (!description.trim()) {
        return { error: 'Mission description is required.', savedTitle: null }
      }

      onCreateMission({
        title,
        description,
        operative,
        status,
        priority,
        attachQuote,
        quoteText: DAILY_QUOTES[0],
      })

      onSavedNavigate()
      return { error: null, savedTitle: title.trim() }
    },
    { error: null, savedTitle: null },
  )

  const previewMission: Mission = {
    id: 'preview',
    codeNumber: 110,
    title,
    jpSubtitle: 'プレビュー',
    description,
    operative,
    status,
    priority,
    liked: true,
    attachQuote,
    quoteText: DAILY_QUOTES[0],
    pinColor: 'pink',
    createdAt: '',
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="grid overflow-hidden rounded-2xl border-2 border-[#e2cfc3] bg-[#fdfbf7] shadow-md lg:grid-cols-12">
        {/* Left: Form */}
        <form action={submitAction} className="space-y-4 p-6 sm:p-7 lg:col-span-6">
          <div>
            <label
              htmlFor="mission-title"
              className="mb-1.5 block text-xs font-bold text-[#5d4642]"
            >
              Title
            </label>
            <input
              id="mission-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Practice Piano"
              className="h-10 w-full rounded-lg border border-[#dfd0c4] bg-white px-3 text-sm text-[#4b3633] focus:border-[#e28f96] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="mission-desc"
              className="mb-1.5 block text-xs font-bold text-[#5d4642]"
            >
              Description
            </label>
            <textarea
              id="mission-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the objective..."
              className="w-full rounded-lg border border-[#dfd0c4] bg-white p-3 text-sm text-[#4b3633] focus:border-[#e28f96] focus:outline-none"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-bold text-[#5d4642]">
              Operative
            </span>
            <div className="grid grid-cols-4 gap-2">
              {OPERATIVE_LIST.map((op) => (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setOperative(op.id)}
                  className={cn(
                    'flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-bold transition-all',
                    operative === op.id
                      ? 'border-[#e08993] bg-[#fbe6e8] text-[#6d373d]'
                      : 'border-[#e4d5c9] bg-white text-[#6f5954] hover:bg-[#faf4ea]',
                  )}
                >
                  <OperativeAvatar operative={op.id} className="h-5 w-5" />
                  <span>{op.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-bold text-[#5d4642]">
              Status
            </span>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatus(opt.id)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-bold transition-all',
                    status === opt.id
                      ? 'border-[#e08993] bg-[#fbe6e8] text-[#6d373d]'
                      : 'border-[#e4d5c9] bg-white text-[#6f5954] hover:bg-[#faf4ea]',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-bold text-[#5d4642]">
              Priority
            </span>
            <div className="flex flex-wrap gap-2">
              {PRIORITY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPriority(opt.id)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-bold transition-all',
                    priority === opt.id
                      ? 'border-[#e08993] bg-[#fbe6e8] text-[#6d373d]'
                      : 'border-[#e4d5c9] bg-white text-[#6f5954] hover:bg-[#faf4ea]',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs font-bold text-[#5d4642]">
            <button
              type="button"
              role="checkbox"
              aria-checked={attachQuote}
              onClick={() => setAttachQuote((prev) => !prev)}
              className={cn(
                'flex h-4 w-4 items-center justify-center rounded border transition-colors',
                attachQuote
                  ? 'border-[#d97c83] bg-[#e9979e] text-white'
                  : 'border-[#cbb8ab] bg-white text-transparent',
              )}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </button>
            <span>Attach Daily Quote</span>
          </label>

          {state.error ? (
            <p className="rounded-lg bg-[#fbe5e6] px-3 py-2 text-xs font-semibold text-[#9d3c44]">
              {state.error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isPending}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#b96b73] bg-gradient-to-b from-[#eb9ca4] to-[#df868f] text-xs font-extrabold tracking-wide text-white shadow-sm transition-all hover:brightness-105 disabled:opacity-60"
          >
            <span>SAVE MISSION</span>
            <Star className="h-3.5 w-3.5 fill-current" />
            <span>ミッション保存 (useActionState)</span>
          </button>
        </form>

        {/* Right: Live Card Preview */}
        <div className="eden-pink-grid-bg flex flex-col items-center justify-center border-t border-[#eed4d7] p-6 sm:p-8 lg:col-span-6 lg:border-l lg:border-t-0">
          <div className="text-center">
            <h3 className="text-sm font-extrabold tracking-wide text-[#4b3633]">
              LIVE CARD PREVIEW
            </h3>
            <p className="text-[11px] font-medium text-[#8a6d68]">
              リアルタイム プレビュー
            </p>
          </div>

          <div className="mt-6 w-full max-w-xs">
            <MissionStampCard mission={previewMission} interactive={false} />
          </div>

          <p className="mt-5 text-xs font-medium text-[#7e6460]">
            ◎ Live realistic preview
          </p>
        </div>
      </div>
    </section>
  )
}
