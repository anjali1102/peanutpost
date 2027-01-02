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

function readTabFromHash(): { tab: BoardTab; vaultOpen: boolean } {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (hash === 'vault') return { tab: 'home', vaultOpen: true }
  if (hash === 'missions' || hash === 'add' || hash === 'home') {
    return { tab: hash, vaultOpen: false }
  }
  return { tab: 'home', vaultOpen: false }
}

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
  const initialRoute = readTabFromHash()
  const [currentOperative, setCurrentOperative] = useState<OperativeId | null>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<BoardTab>(initialRoute.tab)
  const [isVaultOpen, setIsVaultOpen] = useState(initialRoute.vaultOpen)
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

  useEffect(() => {
    if (!currentOperative) return
    const controller = new AbortController()

    async function loadMissions() {
      try {
        const response = await fetch('/api/missions', {
          credentials: 'include',
          signal: controller.signal,
        })
        if (!response.ok) return
        const payload = await response.json().catch(() => null)
        if (Array.isArray(payload?.missions)) {
          setMissions(payload.missions)
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
      }
    }

    loadMissions()
    return () => controller.abort()
  }, [currentOperative])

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
    window.location.hash = '#/home'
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
      window.location.hash = ''
    }
  }, [])

  const selectTab = useCallback((tab: BoardTab) => {
    if (tab === 'vault') {
      setIsVaultOpen((prev) => {
        const next = !prev
        window.location.hash = next ? '#/vault' : `#/${activeTab}`
        return next
      })
      return
    }
    setIsVaultOpen(false)
    setActiveTab(tab)
    window.location.hash = `#/${tab}`
  }, [activeTab])

  const addMission = useCallback(async (input: NewMissionInput) => {
    const response = await fetch('/api/missions', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: input.title.trim(),
        description: input.description.trim(),
        operative: input.operative,
        status: input.status,
        priority: input.priority,
        attachQuote: input.attachQuote,
        quoteText: input.attachQuote ? input.quoteText : undefined,
      }),
    })
    if (!response.ok) return
    const payload = await response.json().catch(() => null)
    if (payload?.mission) {
      setMissions((prev) => [payload.mission, ...prev])
    }
  }, [])

  const toggleMissionLike = useCallback(
    async (id: string) => {
      const target = missions.find((m) => m.id === id)
      if (!target) return
      const nextLiked = !target.liked

      setMissions((prev) =>
        prev.map((m) => (m.id === id ? { ...m, liked: nextLiked } : m)),
      )

      await fetch(`/api/missions/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ liked: nextLiked }),
      })
    },
    [missions],
  )

  const cycleMissionStatus = useCallback(
    async (id: string) => {
      const target = missions.find((m) => m.id === id)
      if (!target) return
      const nextIdx =
        (STATUS_CYCLE.indexOf(target.status) + 1) % STATUS_CYCLE.length
      const nextStatus = STATUS_CYCLE[nextIdx]

      setMissions((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: nextStatus } : m)),
      )

      await fetch(`/api/missions/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      })
    },
    [missions],
  )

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
