import type { BeyondItem, L } from './types'

export const beyondIntro: L = {
  zh: '研究和工作之外，我花很多时间在路上、在镜头后面，也在山里和雪道上。这些经历不写进简历，但决定了我怎么看人、怎么看世界。',
  en: 'Outside research and work, I spend time on the road, behind a camera, in the mountains and on ski slopes. These experiences do not go on a CV, but they shape how I see people and the world.',
}

export const beyondItems: BeyondItem[] = [
  {
    id: 'global-who',
    category: 'global',
    title: { zh: '日内瓦 · 模拟世界卫生大会', en: 'Geneva · Global Model WHO' },
    text: {
      zh: '2025 年 10 月，参加世界卫生组织、世界联合国协会联合会举办的 2025 年度 Global Model WHO，并参访 WHO。把课堂上的全球卫生议题，放到真实的议事规则里想了一遍。',
      en: 'In October 2025, joined the 2025 Global Model WHO convened by WHO and the World Federation of United Nations Associations, and visited WHO. A chance to reconsider global health questions inside real parliamentary rules.',
    },
    cover: 'images/beyond-05.jpg',
  },
  {
    id: 'cycling-qinghai',
    category: 'cycling',
    title: { zh: '青海湖环湖骑行', en: 'Cycling around Qinghai Lake' },
    text: {
      zh: '一个人完成青海湖环湖骑行。路上的日出，是那趟行程里记得最清楚的一幕。',
      en: 'Completed a solo cycling loop around Qinghai Lake. The sunrise on the road is the moment I remember most clearly.',
    },
    cover: 'images/beyond-01.jpg',
  },
  {
    id: 'sports',
    category: 'sports',
    title: { zh: '骑行、徒步、跑步、滑雪', en: 'Cycling, hiking, running, skiing' },
    text: {
      zh: '热爱骑行、徒步、跑步和滑雪。运动让我更能抗压，也更能坚持。',
      en: 'Cycling, hiking, running and skiing have been part of my life for years. Sport has made me more resilient and more persistent.',
    },
    cover: 'images/beyond-06.jpg',
  },
  {
    id: 'travel',
    category: 'travel',
    title: { zh: '独立旅行', en: 'Independent travel' },
    text: { zh: '', en: '' },
    cover: 'images/beyond-02.jpg',
    pending: true,
  },
  {
    id: 'photography',
    category: 'photography',
    title: { zh: '摄影', en: 'Photography' },
    text: { zh: '', en: '' },
    pending: true,
  },
  {
    id: 'campus',
    category: 'campus',
    title: { zh: '校园生活', en: 'Campus life' },
    text: { zh: '', en: '' },
    cover: 'images/beyond-03.jpg',
    pending: true,
  },
  {
    id: 'notes',
    category: 'notes',
    title: { zh: '个人随笔', en: 'Personal notes' },
    text: { zh: '', en: '' },
    pending: true,
  },
]

export const beyondCategories = [
  { id: 'global', label: { zh: '国际交流', en: 'Global exchange' } },
  { id: 'travel', label: { zh: '旅行', en: 'Travel' } },
  { id: 'photography', label: { zh: '摄影', en: 'Photography' } },
  { id: 'cycling', label: { zh: '骑行与户外', en: 'Cycling & outdoors' } },
  { id: 'sports', label: { zh: '运动', en: 'Sport' } },
  { id: 'campus', label: { zh: '校园生活', en: 'Campus life' } },
  { id: 'notes', label: { zh: '个人随笔', en: 'Notes' } },
] as const

// 「旅行地图」暂以地点索引呈现，不绘制未经核实的地图图形；真实素材到位后再补充。
export const placeIndex: { place: L; note: L }[] = [
  {
    place: { zh: '北京', en: 'Beijing' },
    note: { zh: '学习与生活的地方', en: 'Where I study and live' },
  },
  {
    place: { zh: '日内瓦', en: 'Geneva' },
    note: { zh: '2025 Global Model WHO 与 WHO 参访', en: '2025 Global Model WHO and WHO visit' },
  },
  {
    place: { zh: '瑞士', en: 'Switzerland' },
    note: { zh: '国际交流期间的旅行', en: 'Travel during the exchange' },
  },
  {
    place: { zh: '青海湖', en: 'Qinghai Lake' },
    note: { zh: '一个人完成环湖骑行', en: 'Completed a solo cycling loop' },
  },
]
