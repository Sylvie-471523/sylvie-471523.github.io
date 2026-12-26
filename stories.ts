import type { L, StoryItem } from './types'

export const storyCategories = [
  { id: 'events', label: { zh: '重大活动报道', en: 'Major events' } },
  { id: 'people', label: { zh: '人物专访', en: 'Interviews & profiles' } },
  { id: 'campus', label: { zh: '校园文化', en: 'Campus culture' } },
  { id: 'health', label: { zh: '健康传播', en: 'Health communication' } },
] as const

// 三篇推文的标题与发布时间取自用户提供的 mp.weixin.qq.com 原文页面，链接真实可点击。
// 导语、封面等未确认字段留空，预览标注「待补充」，正式发布自动隐藏。
export const stories: StoryItem[] = [
  {
    id: 'beijing-forum-coverage',
    category: 'events',
    title: { zh: '北京论坛报道', en: 'Coverage of the Beijing Forum' },
    dek: { zh: '', en: '' },
    date: { zh: '', en: '' },
    role: { zh: '', en: '' },
    cover: 'images/story-01.jpg',
    link: '',
  },
  {
    id: 'german-president-visit',
    category: 'events',
    title: { zh: '德国总统到访北京大学', en: 'The German President’s Visit to Peking University' },
    dek: { zh: '', en: '' },
    date: { zh: '', en: '' },
    role: { zh: '', en: '' },
    link: '',
  },
  {
    id: 'cambridge-vice-chancellor',
    category: 'events',
    title: {
      zh: '剑桥校长北大开讲，获名誉博士！',
      en: 'The Vice-Chancellor of Cambridge Speaks at Peking University and Receives an Honorary Doctorate',
    },
    dek: { zh: '', en: '' },
    date: { zh: '2026 年 11 月 12 日', en: '12 November 2026' },
    role: { zh: '撰稿', en: 'Writing' },
    cover: 'images/story-02.jpg',
    link: 'https://mp.weixin.qq.com/s/BJfJO_jay2oOvZ85ONIZ7w',
  },
  {
    id: 'welcome-to-long-restaurant',
    category: 'campus',
    title: {
      zh: '「好好吃饭」！《欢迎来龙餐馆》主创来北大了！',
      en: 'The Creators of "Welcome to the Dragon Restaurant" Visit Peking University',
    },
    dek: { zh: '', en: '' },
    date: { zh: '2026 年 8 月 29 日', en: '29 August 2026' },
    role: { zh: '撰稿', en: 'Writing' },
    cover: 'images/story-03.jpg',
    link: 'https://mp.weixin.qq.com/s/uckcIKAiTQdueKKsSq4FpQ',
  },
  {
    id: 'first-snow-at-pku',
    category: 'campus',
    title: { zh: '初雪落燕园，晚安北大', en: 'First Snow over Yanyuan: Goodnight, Peking University' },
    dek: { zh: '', en: '' },
    date: { zh: '2026 年 12 月 6 日', en: '6 December 2026' },
    role: { zh: '撰稿', en: 'Writing' },
    cover: 'images/story-04.jpg',
    link: 'https://mp.weixin.qq.com/s/PEHXMcAclRO-nsSAf45wBQ',
  },
  {
    id: 'menopause-health-comm',
    category: 'health',
    title: { zh: '《更年期，不是忍过去的》三集 AI 健康科普短剧', en: 'Menopause Is Not Something to Endure · three-episode AI-assisted series' },
    dek: {
      zh: '把医学信息放进有情节、有人物的叙事里，一次健康传播与 AIGC 结合的尝试。',
      en: 'Placing medical information inside a narrative with characters: an experiment in health communication with AIGC.',
    },
    date: { zh: '', en: '' },
    role: {
      zh: 'AIGC 健康科普视频制作',
      en: 'AIGC health communication video production',
    },
    cover: 'images/project-menopause.png',
    link: '/projects/menopause-series',
  },
  {
    id: 'pku-wechat-selected',
    category: 'campus',
    title: { zh: '北京大学官方微信公众号代表作品', en: 'Selected work from the PKU Official WeChat Account' },
    dek: { zh: '', en: '' },
    date: { zh: '', en: '' },
    role: { zh: '', en: '' },
    link: '',
    pending: true,
  },
  {
    id: 'interviews-features',
    category: 'people',
    title: { zh: '采访与专题策划', en: 'Interviews and feature planning' },
    dek: { zh: '', en: '' },
    date: { zh: '', en: '' },
    role: { zh: '', en: '' },
    link: '',
    pending: true,
  },
]

export const storiesIntro: L = {
  zh: '在采编部的工作里，我把报道、专访与专题策划当作另一种形式的传播训练：先理解人，再组织信息。以下作品按类别整理，标题、链接与发布时间以官方发布版本为准。',
  en: 'Editorial work is another kind of communication training: understand people first, then organise information. Work below is grouped by category; titles, links and publication dates follow the official releases.',
}
