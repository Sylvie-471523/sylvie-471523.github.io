import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { L, Lang } from './data/types'

const dict = {
  zh: {
    skip: '跳到主要内容',
    langSwitch: '切换语言',
    menu: '菜单',
    closeMenu: '关闭菜单',
    home: '首页',
    pending: '待补充',
    pendingHint: '此部分素材待补充，正式发布时自动隐藏',
    pendingImage: '照片 / 截图待补充',
    viewAll: '查看全部',
    viewDetail: '阅读详情',
    back: '返回',
    backToList: '返回列表',
    openLink: '访问链接',
    external: '外部链接',
    // Home
    heroGreeting: '你好，我是朱思颖',
    heroEyebrow: '北京大学 · 公共卫生学院',
    heroScroll: '向下浏览',
    exploreWork: '浏览我的作品',
    viewResearch: '查看研究',
    downloadCV: '下载简历',
    selectedResearch: '精选研究',
    featuredProjects: '重点项目',
    selectedStories: '写作与传播',
    lifeBeyond: '学术之外',
    homeStatement: '在医学、技术与人文的交叉处，探索更多可能。',
    homeStatementSub: '把研究问题变成可使用的东西，也把人的经验留在文字里。',
    // About
    aboutEyebrow: '关于我',
    aboutTitle: '在研究与现场之间',
    aboutIntro: '北京大学公共卫生学院预防医学专业学生，2027 年 9 月将正式进入研究生一年级。研究兴趣落在卫生政策、数字健康与医学人工智能，同时长期参与校园媒体与健康传播工作。',
    aboutPeopleNote: '这些岗位大多要和人打交道。先听人把话说完，再把事情组织起来，是我这几年最常练的一件事。',
    publishedWork: '已发表成果',
    publishedNote: '这里只列已正式发表的论文。其余工作按状态分别归入科研项目、政策报告与研究中，未确认的发表状态不会写成已发表。',
    timeline: '经历时间线',
    education: '教育背景',
    honors: '荣誉奖励',
    researchSkills: '研究技能',
    techSkills: 'AI 工具与技术能力',
    clinical: '临床实习',
    // Research
    researchEyebrow: '学术研究',
    researchTitle: '从问题出发，回到证据',
    researchIntro: '研究围绕卫生政策与卫生体系、系统综述与统计分析、数字健康平台展开。以下严格区分已发表论文、科研项目、政策报告与研究中的工作；未确认的发表状态不会写成已发表。',
    filterAll: '全部',
    authors: '作者',
    year: '年份',
    venue: '期刊 / 出处',
    status: '状态',
    doi: 'DOI',
    abstract: '摘要',
    contribution: '个人贡献',
    background: '研究背景',
    question: '研究问题',
    methods: '研究方法',
    results: '主要成果',
    reflection: '研究反思',
    figures: '图表',
    originalLink: '原文链接',
    reportNotPublic: '智库报告全文不公开',
    unconfirmedNote: '该项状态未经确认，不列期刊、年份与 DOI。',
    // Projects
    projectsEyebrow: 'AI 与产品实践',
    projectsTitle: '把想法做成可以打开的东西',
    projectsIntro: '从媒体运营、政策研究到学习工具与健康科普，四个项目都始于一个具体的使用场景。',
    users: '用户需求',
    role: '我的角色',
    tools: '使用工具',
    solution: '解决方案',
    process: '开发与迭代过程',
    outcome: '最终成果',
    screenshots: '项目截图',
    experienceProject: '体验项目',
    toolComparison: '工具比较（即梦 / 可灵 / 豆包）',
    promptDesign: 'Prompt 设计',
    failures: '失败案例与迭代过程',
    qualityControl: '医学信息质量控制',
    finalVideo: '最终视频',
    // Stories
    storiesEyebrow: '写作与传播',
    storiesTitle: '写人，也写现场的秩序',
    dek: '导语',
    date: '发布时间',
    readOriginal: '阅读原文',
    linkPending: '原文链接待补充',
    // Beyond
    beyondEyebrow: '生活与探索',
    beyondTitle: '学术之外的部分',
    gallery: '影像画廊',
    placeIndex: '地点索引',
    placeNote: '「旅行地图」暂以地点索引呈现，待真实素材到位后补充。',
    // Contact
    contactEyebrow: '联系我',
    contactTitle: '欢迎聊聊研究与合作',
    contactIntro: '如果你在做医疗 AI、卫生政策、数字健康或健康传播相关的事，欢迎写信。学术交流、合作与国际交流项目都可以通过邮件联系。',
    emailLabel: '电子邮箱',
    githubLabel: 'GitHub',
    cvLabel: '个人简历 PDF',
    cvPending: '公开版本简历待补充',
    otherLinks: '其他公开联系方式',
    otherLinksPending: '待本人确认后添加',
    privacyNote: '本站不公开手机号、证件信息、成绩单、未脱敏科研数据及企业内部资料。',
    // Footer
    footerBackTop: '回到顶部',
    footerNote: '基于 React + TypeScript + Vite 构建 · 内容与代码分离',
    footerRights: '© 2026 Sylvie Zhu 朱思颖',
    notFound: '页面不存在',
    notFoundHint: '这个地址下没有内容，回首页看看。',
  },
  en: {
    skip: 'Skip to main content',
    langSwitch: 'Switch language',
    menu: 'Menu',
    closeMenu: 'Close menu',
    home: 'Home',
    pending: 'To be added',
    pendingHint: 'Material for this section is pending; hidden automatically in the published build',
    pendingImage: 'Photo / screenshot to be added',
    viewAll: 'View all',
    viewDetail: 'Read more',
    back: 'Back',
    backToList: 'Back to list',
    openLink: 'Visit link',
    external: 'External link',
    heroGreeting: "Hi, I'm Sylvie.",
    heroEyebrow: 'Peking University · School of Public Health',
    heroScroll: 'Scroll',
    exploreWork: 'Explore My Work',
    viewResearch: 'View Research',
    downloadCV: 'Download CV',
    selectedResearch: 'Selected Research',
    featuredProjects: 'Featured Projects',
    selectedStories: 'Selected Stories',
    lifeBeyond: 'Life Beyond Academics',
    homeStatement: 'At the intersection of medicine, technology, and the humanities, exploring what is possible.',
    homeStatementSub: 'Turning research questions into usable things, and keeping human experience inside the words.',
    aboutEyebrow: 'About',
    aboutTitle: 'Between research and the field',
    aboutIntro: 'A preventive medicine student at Peking University School of Public Health, starting the first year of graduate study in September 2027. Working across health policy, digital health and medical AI, with a long-standing involvement in campus media and health communication.',
    aboutPeopleNote: 'Most of these roles meant working with people. Listening first, then organising the work, is the habit I have practised most.',
    publishedWork: 'Published work',
    publishedNote: 'Only formally published papers are listed here. Other work is grouped separately as research projects, policy reports and ongoing research; unconfirmed status is never presented as published.',
    timeline: 'Timeline',
    education: 'Education',
    honors: 'Honours & awards',
    researchSkills: 'Research skills',
    techSkills: 'AI tools & technical skills',
    clinical: 'Clinical clerkship',
    researchEyebrow: 'Research',
    researchTitle: 'Starting with questions, returning to evidence',
    researchIntro: 'My research sits across health policy and health systems, systematic review and statistical analysis, and digital health platforms. Published papers, research projects, policy reports and ongoing work are listed separately; unconfirmed publication status is never presented as published.',
    filterAll: 'All',
    authors: 'Authors',
    year: 'Year',
    venue: 'Journal / source',
    status: 'Status',
    doi: 'DOI',
    abstract: 'Abstract',
    contribution: 'My contribution',
    background: 'Background',
    question: 'Research question',
    methods: 'Methods',
    results: 'Key findings',
    reflection: 'Reflection',
    figures: 'Figures',
    originalLink: 'Full text',
    reportNotPublic: 'Full text of the think-tank report is not public',
    unconfirmedNote: 'Status unconfirmed; journal, year and DOI are not listed.',
    projectsEyebrow: 'AI & product practice',
    projectsTitle: 'Making ideas you can actually open',
    projectsIntro: 'From media operations and policy research to study tools and health communication: each project began with a concrete use case.',
    users: 'User needs',
    role: 'My role',
    tools: 'Tools',
    solution: 'Solution',
    process: 'Development & iteration',
    outcome: 'Outcome',
    screenshots: 'Screenshots',
    experienceProject: 'Open the project',
    toolComparison: 'Tool comparison (Jimeng / Kling / Doubao)',
    promptDesign: 'Prompt design',
    failures: 'Failed attempts & iteration',
    qualityControl: 'Medical information quality control',
    finalVideo: 'Final videos',
    storiesEyebrow: 'Writing & communication',
    storiesTitle: 'Writing about people, and how events are held together',
    dek: 'Introduction',
    date: 'Published',
    readOriginal: 'Read the article',
    linkPending: 'Article link to be added',
    beyondEyebrow: 'Beyond',
    beyondTitle: 'The part outside academia',
    gallery: 'Photo gallery',
    placeIndex: 'Place index',
    placeNote: 'A travel map will be added once real material is available; shown here as a place index.',
    contactEyebrow: 'Contact',
    contactTitle: 'Let’s talk about research and collaboration',
    contactIntro: 'If you work on medical AI, health policy, digital health or health communication, I would be glad to hear from you. Academic exchange, collaboration and international programmes are all welcome by email.',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    cvLabel: 'CV (PDF)',
    cvPending: 'Public CV to be added',
    otherLinks: 'Other public channels',
    otherLinksPending: 'To be added after confirmation',
    privacyNote: 'This site does not publish phone numbers, identity documents, transcripts, un-anonymised research data or internal company materials.',
    footerBackTop: 'Back to top',
    footerNote: 'Built with React + TypeScript + Vite · content separated from code',
    footerRights: '© 2026 Sylvie Zhu',
    notFound: 'Page not found',
    notFoundHint: 'Nothing here. Head back to the homepage.',
  },
} as const

export type TKey = keyof typeof dict.zh

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  toggleLang: () => void
  t: (k: TKey) => string
  pick: (l?: L) => string
  showPending: boolean
}

const LangCtx = createContext<Ctx | null>(null)

// 预览 / 开发模式显示「待补充」占位；正式发布构建设置 VITE_SHOW_PENDING=false 后自动隐藏
export const SHOW_PENDING = import.meta.env.VITE_SHOW_PENDING !== 'false'

const STORAGE_KEY = 'sylvie-site-lang'

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    return saved === 'en' ? 'en' : 'zh'
  })

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, l)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    const d = dict[lang]
    document.title = lang === 'zh'
      ? 'Sylvie Zhu 朱思颖 · 公共卫生 · 卫生政策 · AI'
      : 'Sylvie Zhu · Public Health, Health Policy & AI'
    const desc = document.querySelector('meta[name="description"]')
    if (desc) {
      desc.setAttribute(
        'content',
        lang === 'zh'
          ? '朱思颖（Sylvie Zhu）的个人学术主页与研究作品集。北京大学公共卫生学院预防医学专业，关注卫生政策、数字健康与人工智能。'
          : `${d.homeStatement} Sylvie Zhu's academic homepage and portfolio: preventive medicine at Peking University, working across health policy, digital health and AI.`,
      )
    }
  }, [lang])

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang(lang === 'zh' ? 'en' : 'zh'),
      t: (k: TKey) => dict[lang][k] as string,
      pick: (l?: L) => (l ? l[lang] : ''),
      showPending: SHOW_PENDING,
    }),
    [lang, setLang],
  )

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export function useLang(): Ctx {
  const ctx = useContext(LangCtx)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
