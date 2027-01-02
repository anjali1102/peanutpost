import { useCallback, useEffect, useMemo, useState } from 'react'
import { INITIAL_MISSIONS, INITIAL_QUOTES, OPERATIVE_LIST } from '@/data/seed'
import type {
  BoardTab,
  Mission,
  MissionStatus,
  OperativeId,
  QuoteItem,
} from '@/types/eden'

const STATUS_CYCLE: MissionStatus[] = ['waku_waku', 'classified', 'peanuts_secured']

export interface NewMissionInput {
  title: string
  description: string
  operative: OperativeId
  status: MissionStatus
  priority: Mission['priority']
  attachQuote: boolean
  quoteText?: string
}

export function useEdenBoard() {
  const [currentOperative, setCurrentOperative] = useState<OperativeId | null>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<BoardTab>('home')
  const [isVaultOpen, setIsVaultOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [missions, setMissions] = useState<Mission[]>(INITIAL_MISSIONS)
  const [quotes, setQuotes] = useState<QuoteItem[]>(INITIAL_QUOTES)

  useEffect(() => {
    const controller = new AbortController()

    async function restoreSession() {
      try {
        const response = await fetch('/api/auth/me', {
          credentials: 'include',
          signal: controller.signal,
        })
        if (!response.ok) return
        const payload = await response.json().catch(() => null)
        if (payload?.user?.role) {
          setCurrentOperative(payload.user.role)
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
      } finally {
        if (!controller.signal.aborted) {
          setIsAuthLoading(false)
        }
      }
    }

    restoreSession()
    return () => controller.abort()
  }, [])

  const signIn = useCallback((operative: OperativeId) => {
    setCurrentOperative(operative)
    setActiveTab('home')
    setIsVaultOpen(false)
  }, [])

  const signOut = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      })
    } finally {
      setCurrentOperative(null)
      setIsVaultOpen(false)
    }
  }, [])

  const selectTab = useCallback((tab: BoardTab) => {
    if (tab === 'vault') {
      setIsVaultOpen((prev) => !prev)
      return
    }
    setIsVaultOpen(false)
    setActiveTab(tab)
  }, [])

  const addMission = useCallback((input: NewMissionInput) => {
    const pinColors: Mission['pinColor'][] = ['pink', 'gold', 'mint', 'rose']
    setMissions((prev) => {
      const nextCode =
        prev.reduce((max, m) => Math.max(max, m.codeNumber), 100) + 1
      const newMission: Mission = {
        id: `m-${nextCode}`,
        codeNumber: nextCode,
        title: input.title.trim(),
        jpSubtitle: '新規ミッション',
        description: input.description.trim(),
        operative: input.operative,
        status: input.status,
        priority: input.priority,
        liked: false,
        attachQuote: input.attachQuote,
        quoteText: input.attachQuote ? input.quoteText : undefined,
        pinColor: pinColors[nextCode % pinColors.length],
        createdAt: new Date().toISOString(),
      }
      return [newMission, ...prev]
    })
  }, [])

  const toggleMissionLike = useCallback((id: string) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, liked: !m.liked } : m)),
    )
  }, [])

  const cycleMissionStatus = useCallback((id: string) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m
        const nextIdx = (STATUS_CYCLE.indexOf(m.status) + 1) % STATUS_CYCLE.length
        return { ...m, status: STATUS_CYCLE[nextIdx] }
      }),
    )
  }, [])

  const toggleQuoteLike = useCallback((id: string) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, liked: !q.liked } : q)),
    )
  }, [])

  const stats = useMemo(() => {
    const total = missions.length
    const secured = missions.filter((m) => m.status === 'peanuts_secured').length
    const wakuWaku = missions.filter((m) => m.status === 'waku_waku').length
    const classified = missions.filter((m) => m.status === 'classified').length
    const percentage = total > 0 ? Math.round((secured / total) * 100) : 0

    const operativeProgress = OPERATIVE_LIST.map((op) => {
      const opMissions = missions.filter((m) => m.operative === op.id)
      const opSecured = opMissions.filter((m) => m.status === 'peanuts_secured').length
      const pct =
        opMissions.length > 0 ? Math.round((opSecured / opMissions.length) * 100) : 100
      return {
        operative: op,
        total: opMissions.length,
        completed: opSecured,
        percentage: pct,
      }
    })

    return {
      total,
      secured,
      wakuWaku,
      classified,
      percentage,
      operativeProgress,
    }
  }, [missions])

  const exportStats = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      board: 'EDEN BOARD',
      summary: {
        totalMissions: stats.total,
        peanutsSecured: stats.secured,
        completionPercentage: stats.percentage,
      },
      missions,
      quotes,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'eden-board-stats.json'
    link.click()
    URL.revokeObjectURL(url)
  }, [missions, quotes, stats])

  return {
    currentOperative,
    isAuthLoading,
    activeTab,
    isVaultOpen,
    searchQuery,
    missions,
    quotes,
    stats,
    setSearchQuery,
    setIsVaultOpen,
    signIn,
    signOut,
    selectTab,
    addMission,
    toggleMissionLike,
    cycleMissionStatus,
    toggleQuoteLike,
    exportStats,
  }
}
