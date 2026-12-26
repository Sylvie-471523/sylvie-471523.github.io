import type { ProjectItem } from './types'
import { externalLinks } from './site'

// 四个重点产品/创作项目。外部链接均为用户提供的真实地址。
// 空字符串字段 = 尚未提供，预览显示「待补充」，正式发布自动隐藏。
export const projects: ProjectItem[] = [
  {
    id: 'pku-x-admin',
    no: '01',
    title: { zh: '小北 X 计划项目管理网站', en: 'PKU X Plan · Project Admin Site' },
    subtitle: {
      zh: '把阅读打卡与迎新季活动的内容、书单与排期放进同一个地方',
      en: 'One place for the reading check-in and orientation programme: content, book lists and schedules',
    },
    kind: { zh: '媒体运营 × 产品原型', en: 'Media operations × product prototype' },
    cover: 'images/project-xplan.png',
    link: externalLinks.xplan,
    linkNote: { zh: '站点已上线，可直接访问', en: 'Live site, open directly' },
    background: {
      zh: '北京大学官方微信公众号「小北 X 计划」包含阅读打卡与迎新季活动，涉及书单、互动策划与内容排期。活动信息分散时，运营与协作成本会随之上升。',
      en: 'The "PKU X Plan" of Peking University’s official WeChat account includes a reading check-in programme and orientation-season activities, involving book lists, interactive formats and editorial scheduling. Scattered information makes operations and collaboration costly.',
    },
    users: {
      zh: '需要一个集中查看与管理活动信息、书单和内容的入口，便于团队协作与后续复用。',
      en: 'A single entry point to review and manage programme information, book lists and content, supporting teamwork and reuse.',
    },
    role: {
      zh: '结合采编运营与 AI 辅助编程的工作方式，独立完成站点原型。',
      en: 'Combining editorial operations with AI-assisted programming to build the site prototype independently.',
    },
    tools: { zh: '', en: '' },
    solution: {
      zh: '以独立静态网站承载项目信息，集中呈现与管理活动内容；站点已上线，可通过下方链接访问。',
      en: 'A standalone static site that organises project information in one place; the site is live and available through the link below.',
    },
    process: { zh: '', en: '' },
    outcome: {
      zh: '已上线的项目管理网站：https://sylvie-471523.github.io/PKU-X-admin/',
      en: 'A live project admin site: https://sylvie-471523.github.io/PKU-X-admin/',
    },
    reflection: { zh: '', en: '' },
    screenshots: ['images/project-xplan.png'],
  },
  {
    id: 'tri-medical-platform',
    no: '02',
    title: { zh: '三医联动数字健康平台', en: 'Tri-sectoral Digital Health Platform' },
    subtitle: {
      zh: '从三医协同的问题清单，走向可交互的数据联动平台原型',
      en: 'From a problem map of tri-sectoral coordination to an interactive platform prototype',
    },
    kind: { zh: '卫生政策 × 数据产品', en: 'Health policy × data product' },
    cover: 'images/project-tri.png',
    link: externalLinks.triMedical,
    linkNote: { zh: '在线原型（分享链接）', en: 'Online prototype (shared link)' },
    background: {
      zh: '医疗、医保、医药三医数据联动是协同治理的基础。围绕这一议题，已形成智库专题报告《我国三医数据联动存在问题及下一步建议》与挑战杯获奖作品《「三医联动」背景下数字健康平台构建理论探索》。',
      en: 'Data linkage across medical care, health insurance and pharmaceuticals underpins coordinated governance. This work builds on the think-tank report "Problems and Next-step Recommendations for Data Linkage" and the award-winning Challenge Cup project on digital health platform theory.',
    },
    users: {
      zh: '研究者与政策讨论需要把分散的访谈与资料，转换成可对照、可检索、可展示的结构化结果。',
      en: 'Researchers and policy discussions need scattered interviews and materials turned into structured, comparable and presentable results.',
    },
    role: {
      zh: '参与研究框架设计、资料编码与平台原型搭建。',
      en: 'Contributing to research framing, material coding and platform prototyping.',
    },
    tools: { zh: '', en: '' },
    solution: {
      zh: '以 CFIR 2.0 实施性研究框架为分析视角，对素材叠加「医疗 / 医保 / 医药」三医身份与「组织协同 / 业务协同 / 制度保障 / 执行保障」四维双标签，形成矩阵交叉表并用于热力图呈现，再以在线页面承载结果。',
      en: 'Using CFIR 2.0 as the analytic lens, materials were double-coded by three sector identities and four coordination dimensions, producing a cross-matrix and heatmap visualisation, delivered as an online page.',
    },
    process: { zh: '', en: '' },
    outcome: {
      zh: '形成可在线访问的数字健康平台原型；相关理论探索作品获 2025 年 6 月北京大学第三十三届「挑战杯」五四青年科学奖竞赛三等奖。',
      en: 'An online platform prototype; the related theoretical work received a Third Prize in Peking University’s 33rd Challenge Cup (May Fourth Youth Science Award), June 2025.',
    },
    reflection: { zh: '', en: '' },
    screenshots: ['images/project-tri.png'],
  },
  {
    id: 'ai-study-platform',
    no: '03',
    title: { zh: 'AI 辅助学习与复习资料平台', en: 'AI-assisted Study & Revision Platform' },
    subtitle: {
      zh: '从一份期末复习资料开始的交互式网页',
      en: 'An interactive web page that began as exam revision notes',
    },
    kind: { zh: 'AI 辅助编程 × 学习工具', en: 'AI-assisted programming × study tool' },
    cover: 'images/project-study.png',
    link: externalLinks.studyPlatform,
    linkNote: { zh: '在线体验', en: 'Live demo' },
    background: {
      zh: '职业病学期末备考期间，需要把题目、答案与自己的标注整合在一个可反复使用的复习界面里，而不是散落在文档与纸质材料中。',
      en: 'During occupational medicine exam preparation, questions, answers and personal annotations needed one reusable interface rather than scattered documents and paper notes.',
    },
    users: {
      zh: '按题型汇总复习内容；高亮、胶带词与笔记批注需要被记住；答案与作答状态在刷新后仍然存在。',
      en: 'Revision content grouped by question type; highlights, taped terms and annotations need to persist; answers and progress should survive a refresh.',
    },
    role: {
      zh: '从需求梳理、交互设计到开发实现，独立完成的个人工具。',
      en: 'Independently built personal tool, from requirements and interaction design to implementation.',
    },
    tools: {
      zh: 'AI 辅助编程、HTML / CSS / JavaScript、浏览器 localStorage（键名 pk_highlights、pk_tape_words）。',
      en: 'AI-assisted programming, HTML / CSS / JavaScript, browser localStorage (keys pk_highlights, pk_tape_words).',
    },
    solution: {
      zh: '交互式复习网页：按题型汇总内容，支持文本高亮、胶带词、笔记批注与答案持久化，标注数据保存在浏览器本地。',
      en: 'An interactive revision page: content grouped by question type, with text highlights, taped terms, annotations and persistent answers stored locally in the browser.',
    },
    process: {
      zh: '以个人真实复习流程为起点，按题型汇总 → 高亮与胶带词 → 笔记批注 → 答案持久化的顺序逐步叠加功能。',
      en: 'Starting from a real personal revision workflow, features were added step by step: grouping by question type, highlights and taped terms, annotations, then answer persistence.',
    },
    outcome: {
      zh: '已上线可访问的复习平台页面，具备本地存储的高亮、胶带词、批注与作答记录。',
      en: 'A live revision platform with locally stored highlights, taped terms, annotations and answer records.',
    },
    reflection: { zh: '', en: '' },
    screenshots: ['images/project-study.png'],
  },
  {
    id: 'menopause-series',
    no: '04',
    title: { zh: '《更年期，不是忍过去的》', en: 'Menopause Is Not Something to Endure' },
    subtitle: {
      zh: '三集 AI 健康科普短剧',
      en: 'A three-episode AI-assisted health communication short drama',
    },
    kind: { zh: 'AIGC × 健康传播', en: 'AIGC × health communication' },
    cover: 'images/project-menopause.png',
    background: {
      zh: '以三集短剧的形式做更年期健康科普，尝试把医学信息放进有情节、有人物的叙事里。项目使用 AIGC 视频与图像工具辅助制作。',
      en: 'A three-episode short drama communicating health information about menopause, placing medical facts inside a narrative with characters, produced with AIGC video and image tools.',
    },
    users: {
      zh: '面向需要理解更年期相关健康信息的公众，用可看完、可共情的形式替代说教式科普。',
      en: 'For a general audience seeking understandable information about menopause, replacing didactic explanation with a short, empathetic narrative.',
    },
    role: { zh: '', en: '' },
    tools: {
      zh: '即梦、可灵、豆包等 AIGC 工具。',
      en: 'AIGC tools including Jimeng, Kling and Doubao.',
    },
    solution: { zh: '', en: '' },
    process: { zh: '', en: '' },
    outcome: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
    toolComparison: { zh: '', en: '' },
    promptDesign: { zh: '', en: '' },
    failures: { zh: '', en: '' },
    qualityControl: { zh: '', en: '' },
    finalVideo: { zh: '', en: '' },
    screenshots: ['images/project-menopause.png'],
  },
]
