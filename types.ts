// 全站内容均为「中英成对」的结构化数据。
// 约定：L 字段的 zh / en 若为空字符串，表示该信息尚未确认。
// 预览模式下显示「待补充」标注；正式发布（VITE_SHOW_PENDING=false）时自动隐藏该字段。
export type L = { zh: string; en: string }
export type Lang = 'zh' | 'en'

export type ResearchCategory = 'publications' | 'projects' | 'reports' | 'ongoing'
export type ResearchStatus =
  | 'published'   // 已发表
  | 'accepted'    // 已录用
  | 'submitted'   // 在投
  | 'ongoing'     // 研究中
  | 'report'      // 已形成的智库/政策报告
  | 'unconfirmed' // 状态待本人确认

export interface ResearchItem {
  id: string
  category: ResearchCategory
  status: ResearchStatus
  title: L
  authors?: string
  year?: string
  venue?: L
  volume?: string
  doi?: string
  link?: string
  abstract?: L
  contribution?: L
  background?: L
  question?: L
  methods?: L
  results?: L
  reflection?: L
  cover?: string
  pending?: boolean // 整条为待补充骨架，正式发布时隐藏
}

export interface ProjectItem {
  id: string
  no: string
  title: L
  subtitle: L
  kind: L
  year?: string
  cover?: string
  link?: string
  linkNote?: L
  background?: L
  users?: L
  role?: L
  tools?: L
  solution?: L
  process?: L
  outcome?: L
  reflection?: L
  // 健康科普视频项目的专属栏目
  toolComparison?: L
  promptDesign?: L
  failures?: L
  qualityControl?: L
  finalVideo?: L
  screenshots?: string[]
  pending?: boolean
}

export interface StoryItem {
  id: string
  category: 'events' | 'people' | 'campus' | 'health'
  title: L
  dek?: L
  date?: L
  role?: L
  cover?: string
  link?: string
  pending?: boolean
}

export interface TimelineItem {
  id: string
  period: L
  title: L
  org?: L
  detail?: L
  kind: 'education' | 'work' | 'media' | 'global' | 'clinical'
  pending?: boolean
}

export interface HonorItem {
  id: string
  year: string
  title: L
  org?: L
  group: 'scholarship' | 'service' | 'media' | 'research'
}

export interface BeyondItem {
  id: string
  category: 'global' | 'travel' | 'photography' | 'cycling' | 'sports' | 'campus' | 'notes'
  title: L
  text?: L
  cover?: string
  pending?: boolean
}

export interface ImageAsset {
  key: string
  src: string
  alt: L
  available: boolean
  note: L
}
