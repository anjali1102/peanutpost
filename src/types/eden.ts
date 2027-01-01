export type OperativeId = 'loid' | 'yor' | 'anya' | 'bond'

export type MissionStatus = 'waku_waku' | 'classified' | 'peanuts_secured'

export type MissionPriority = 'low' | 'medium' | 'high' | 'urgent'

export type BoardTab = 'home' | 'missions' | 'add' | 'vault'

export interface OperativeProfile {
  id: OperativeId
  name: string
  jpName: string
  codename: string
  accentBg: string
  accentText: string
  ringColor: string
}

export interface Mission {
  id: string
  codeNumber: number
  title: string
  jpSubtitle: string
  description: string
  operative: OperativeId
  status: MissionStatus
  priority: MissionPriority
  liked: boolean
  attachQuote?: boolean
  quoteText?: string
  pinColor: 'pink' | 'gold' | 'mint' | 'rose'
  createdAt: string
}

export interface QuoteItem {
  id: string
  text: string
  author: string
  tone: 'cream' | 'mint' | 'blush'
  liked: boolean
  pinnedOnHome: boolean
}

export interface StatusMeta {
  id: MissionStatus
  label: string
  jpLabel: string
  badgeBg: string
  badgeText: string
  stampText: string
  stampSubtext: string
  stampColor: string
}

export interface PriorityMeta {
  id: MissionPriority
  label: string
  dotColor: string
}
