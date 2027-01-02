import type {
  Mission,
  MissionPriority,
  MissionStatus,
  OperativeId,
  OperativeProfile,
  PriorityMeta,
  QuoteItem,
  StatusMeta,
} from '@/types/eden'

export const OPERATIVES: Record<OperativeId, OperativeProfile> = {
  loid: {
    id: 'loid',
    name: 'Loid',
    jpName: 'ロイド',
    codename: 'Twilight',
    accentBg: 'bg-[#e7efe7]',
    accentText: 'text-[#3c5740]',
    ringColor: '#8db38b',
  },
  yor: {
    id: 'yor',
    name: 'Yor',
    jpName: 'ヨル',
    codename: 'Thorn Princess',
    accentBg: 'bg-[#f8e4e6]',
    accentText: 'text-[#8c434a]',
    ringColor: '#000000ff',
  },
  anya: {
    id: 'anya',
    name: 'Anya',
    jpName: 'アーニャ',
    codename: 'Subject 007',
    accentBg: 'bg-[#fde5ea]',
    accentText: 'text-[#9e4758]',
    ringColor: '#e78fa0',
  },
  bond: {
    id: 'bond',
    name: 'Bond',
    jpName: 'ボンド',
    codename: 'Borf!',
    accentBg: 'bg-[#f4eee4]',
    accentText: 'text-[#6c574c]',
    ringColor: '#c9b39b',
  },
}

export const OPERATIVE_LIST: OperativeProfile[] = [
  OPERATIVES.loid,
  OPERATIVES.yor,
  OPERATIVES.anya,
  OPERATIVES.bond,
]

export const STATUS_META: Record<MissionStatus, StatusMeta> = {
  waku_waku: {
    id: 'waku_waku',
    label: 'WAKU WAKU',
    jpLabel: 'わくわく',
    badgeBg: 'bg-[#f7d8dc]',
    badgeText: 'text-[#8c3f49]',
    stampText: 'わくわく!',
    stampSubtext: 'Mission Active',
    stampColor: '#d17884',
  },
  classified: {
    id: 'classified',
    label: 'CLASSIFIED',
    jpLabel: '機密',
    badgeBg: 'bg-[#f6e3ba]',
    badgeText: 'text-[#7d5a20]',
    stampText: '機密',
    stampSubtext: 'Classified',
    stampColor: '#c28b3b',
  },
  peanuts_secured: {
    id: 'peanuts_secured',
    label: 'PEANUTS SECURED',
    jpLabel: '任務完了',
    badgeBg: 'bg-[#cfe5ce]',
    badgeText: 'text-[#355a36]',
    stampText: '任務完了',
    stampSubtext: 'Peanuts Secured',
    stampColor: '#548c56',
  },
}

export const PRIORITY_META: Record<MissionPriority, PriorityMeta> = {
  low: { id: 'low', label: 'Low', dotColor: 'bg-[#9bc49a]' },
  medium: { id: 'medium', label: 'Medium', dotColor: 'bg-[#e4b65e]' },
  high: { id: 'high', label: 'High', dotColor: 'bg-[#e08b8b]' },
  urgent: { id: 'urgent', label: 'Urgent', dotColor: 'bg-[#c45c5c]' },
}

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm-101',
    codeNumber: 101,
    title: 'Operation Strix',
    jpSubtitle: 'ストリクス作戦',
    description: 'Prep stargazing notes',
    operative: 'loid',
    status: 'classified',
    priority: 'high',
    liked: true,
    pinColor: 'gold',
    createdAt: '2027-01-01T09:00:00Z',
  },
  {
    id: 'm-102',
    codeNumber: 102,
    title: 'Practice Piano',
    jpSubtitle: 'ピアノの練習',
    description: 'Anya must get Stella Star!',
    operative: 'anya',
    status: 'waku_waku',
    priority: 'medium',
    liked: true,
    pinColor: 'pink',
    createdAt: '2027-01-01T10:15:00Z',
  },
  {
    id: 'm-103',
    codeNumber: 103,
    title: 'Math Quiz',
    jpSubtitle: '算数小テスト',
    description: 'Master double digits',
    operative: 'anya',
    status: 'peanuts_secured',
    priority: 'medium',
    liked: true,
    pinColor: 'mint',
    createdAt: '2027-01-01T11:30:00Z',
  }
]

export const INITIAL_QUOTES: QuoteItem[] = [
  {
    id: 'q-1',
    text: 'Peanuts are justice.',
    author: 'Anya Forger',
    tone: 'cream',
    liked: true,
    pinnedOnHome: true,
  },
  {
    id: 'q-2',
    text: 'Waku waku! Missions start after tea!',
    author: 'Anya Forger',
    tone: 'mint',
    liked: true,
    pinnedOnHome: true,
  },
  {
    id: 'q-3',
    text: 'Anya likes peanuts. Anya hates carrots.',
    author: 'Anya Forger',
    tone: 'blush',
    liked: false,
    pinnedOnHome: false,
  }
]

export const DAILY_QUOTES = [
  'Peanuts are justice.',
  'Waku waku! Every Stella Star counts!',
  'Anya is a spy too—quietly!',
  'Tea time fuels Operation Strix.',
]
