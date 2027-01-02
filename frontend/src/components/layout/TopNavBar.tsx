import { Bell, LogOut, Search } from 'lucide-react'
import { OperativeAvatar } from '@/components/illustrations/EdenArtwork'
import { OPERATIVES } from '@/data/seed'
import type { BoardTab, OperativeId } from '@/types/eden'
import { cn } from '@/lib/utils'

interface TopNavBarProps {
  activeTab: BoardTab
  isVaultOpen: boolean
  searchQuery: string
  currentOperative: OperativeId
  pendingCount: number
  onSelectTab: (tab: BoardTab) => void
  onSearchChange: (value: string) => void
  onSignOut: () => void
}

const NAV_ITEMS: { id: BoardTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'missions', label: 'Missions' },
  { id: 'add', label: 'Add Mission' },
  { id: 'vault', label: 'Vault' },
]

export function TopNavBar({
  activeTab,
  isVaultOpen,
  searchQuery,
  currentOperative,
  pendingCount,
  onSelectTab,
  onSearchChange,
  onSignOut,
}: TopNavBarProps) {
  const operative = OPERATIVES[currentOperative]

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#e5d5c8] bg-[#fdfaf5]/95 px-5 py-2.5 backdrop-blur-sm">
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
        >
          <OperativeAvatar operative="anya" className="h-8 w-8" />
          <div className="leading-none">
            <div className="text-sm font-extrabold tracking-wide text-[#4b3633]">
              EDEN BOARD
            </div>
            <div className="text-[10px] font-medium text-[#927a74]">
              エデンボード
            </div>
          </div>
        </button>

        <nav className="flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'vault' ? isVaultOpen : !isVaultOpen && activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={cn(
                  'relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm',
                  isActive
                    ? 'bg-[#fbe6e8] text-[#6d373d] after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#d97c83]'
                    : 'text-[#6f5954] hover:bg-[#f4ebe0] hover:text-[#4b3633]',
                )}
              >
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <label className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9b847e]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            aria-label="Search missions and quotes"
            className="h-8 w-44 rounded-lg border border-[#e0cfc3] bg-white/80 pl-8 pr-3 text-xs text-[#4b3633] placeholder:text-[#a68f89] focus:border-[#e28f96] focus:outline-none lg:w-56"
          />
        </label>

        <button
          type="button"
          onClick={() => onSelectTab('vault')}
          title="Open Eden Vault & Analytics"
          className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#e2d2c6] bg-[#faf4ea] text-[#6f5954] transition-colors hover:bg-[#fbe6e8]"
        >
          <Bell className="h-4 w-4" />
          {pendingCount > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#df7a82] px-1 text-[9px] font-bold text-white">
              {pendingCount}
            </span>
          ) : null}
        </button>

        <div className="flex items-center gap-1.5 rounded-full border border-[#e2d2c6] bg-[#faf4ea] py-0.5 pl-1 pr-2">
          <OperativeAvatar operative={currentOperative} className="h-6 w-6" />
          <span className="hidden text-xs font-semibold text-[#4b3633] md:inline">
            {operative.name}
          </span>
          <button
            type="button"
            onClick={onSignOut}
            title="Sign out to Operative Gate"
            className="ml-0.5 rounded-full p-1 text-[#8f7771] transition-colors hover:bg-[#fbe6e8] hover:text-[#6d373d]"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  )
}
