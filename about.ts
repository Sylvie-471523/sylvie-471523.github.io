import type { HonorItem, L, TimelineItem } from './types'

// 教育、实习、学生工作与国际交流信息来自用户本人说明及研究生阶段申请表。
// 成绩、学号、出生日期、手机号等隐私信息一律不进入本站。
// 政治面貌不单独展示，通过本科生党支部副书记等学生工作经历自然体现。
export const timeline: TimelineItem[] = [
  {
    id: 'edu-undergrad',
    period: { zh: '2022 — 至今', en: '2022 — Present' },
    title: { zh: '预防医学（七年制本硕连读）', en: 'Preventive Medicine, 7-year BS/MS program' },
    org: { zh: '北京大学公共卫生学院 · 2022 级', en: 'Peking University School of Public Health · Class of 2022' },
    detail: {
      zh: '长学制培养，本科阶段课程与科研训练并行，2027 年 9 月将正式进入研究生一年级。',
      en: 'A long-track program combining undergraduate coursework and research training; the first year of graduate study begins in September 2027.',
    },
    kind: 'education',
  },
  {
    id: 'edu-graduate',
    period: { zh: '2027 年 9 月起', en: 'From September 2027' },
    title: { zh: '研究生一年级', en: 'First year of graduate study' },
    org: { zh: '北京大学中国卫生发展研究中心', en: 'China Center for Health Development Studies, Peking University' },
    detail: {
      zh: '硕士阶段导师已确定，将在该中心继续学习。',
      en: 'Graduate supervisor confirmed; study will continue at this center.',
    },
    kind: 'education',
  },
  {
    id: 'intern-medical-affairs',
    period: { zh: '—', en: '—' },
    title: { zh: '医学事务部 · 女性健康方向实习', en: 'Medical Affairs Internship · Women’s Health' },
    org: { zh: '亚虹医药', en: 'Asieris Pharmaceuticals' },
    detail: {
      zh: '检索 HPV 感染及宫颈上皮内瘤变（CIN）相关中英文文献，梳理诊疗指南与专家共识；对比 HAL 与 ALA 光动力治疗 CIN1/2 的临床证据，按疗程和随访汇总疗效、复发及不良反应；协助 2 项研究的主中心伦理申请，整理研究方案与伦理材料，跟进入组与随访进度；参与线下学术会议组织并撰写会议纪要。具体实习起止日期不公开。',
      en: 'Reviewed Chinese and English literature on HPV infection and cervical intraepithelial neoplasia (CIN), summarising clinical guidelines and expert consensus; compared clinical evidence for HAL versus ALA photodynamic therapy in CIN1/2 by treatment course and follow-up; supported the ethics applications of two studies and prepared protocols and ethics materials; joined academic conference organisation and wrote meeting minutes. Exact internship dates are not published.',
    },
    kind: 'work',
  },
  {
    id: 'xicheng-health-promotion',
    period: { zh: '2026 年 8 月 · 4 周', en: 'August 2026 · 4 weeks' },
    title: { zh: '爱国卫生运动（健康促进）科实习', en: 'Internship · Patriotic Health Campaign and Health Promotion Division' },
    org: { zh: '北京市西城区卫生健康委员会', en: 'Xicheng District Health Commission, Beijing' },
    detail: {
      zh: '在爱国卫生运动（健康促进）科实习的四周里，我主要负责与各部门联络，汇总报送材料，核对统计指标，并跟进反馈意见。参与蚊媒防制工作时，我陪同市级专家组走访了 6 个街道，协助现场联络，整理专家提出的问题和建议。\n在带教老师指导下，我参与修订《健康北京行动2025年度监测评估报告》，梳理各地政策与实践，撰写《健康影响评估制度建设进展报告》，并协助制作严重精神障碍个案管理交流课件。',
      en: 'My main role was to coordinate with departments across Xicheng. I collected their submissions, checked how indicators were defined and followed up on feedback. I also accompanied a municipal expert team to six subdistricts, coordinated site visits and recorded their recommendations on mosquito control.\nUnder supervision, I helped revise the 2025 Healthy Beijing Action monitoring and evaluation report. I reviewed local policies, wrote a progress report on health impact assessment and helped prepare slides on case management for people with severe mental illness.',
    },
    kind: 'work',
  },
  {
    id: 'clinical-rotation',
    period: { zh: '2025 年全年', en: 'January – December 2025' },
    title: { zh: '临床轮转与门诊跟诊', en: 'Clinical rotations and outpatient shadowing' },
    org: { zh: '北京市海淀医院', en: 'Beijing Haidian Hospital' },
    detail: {
      zh: '2025 年，我在海淀医院度过了完整的临床实习年，先后在内科、外科、妇产科、儿科和全科医学科等科室轮转。跟随带教医生出门诊时，我观察他们如何询问病史、解释检查结果，也在病房里学习为患者测量血糖等基础操作。',
      en: 'I spent 2025 rotating through internal medicine, surgery, obstetrics and gynaecology, paediatrics and general practice at Beijing Haidian Hospital. In outpatient clinics, I observed how physicians took medical histories and explained test results. On the wards, I practised bedside skills such as checking blood glucose.',
    },
    kind: 'clinical',
  },
  {
    id: 'media-pku-wechat',
    period: { zh: '—', en: '—' },
    title: { zh: '采编部副总编', en: 'Deputy Editor-in-Chief, Editorial Department' },
    org: { zh: '北京大学官方微博微信团队', en: 'Peking University Official Weibo & WeChat Student Team' },
    detail: {
      zh: '参与官微内容采编与选题策划；2026 年 10 月获 2025–2026 年度北京大学官方微博微信学生团队优秀记者标兵；所写文章获教育部思政建设公众号「十佳」原创推文。',
      en: 'Editorial work and topic planning for the university’s official account; named an Outstanding Student Journalist of the Peking University Official Weibo & WeChat Student Team for 2025–2026 (October 2026); an article was selected as a "Top Ten" original post by the Ministry of Education’s ideological and political education account.',
    },
    kind: 'media',
  },
  {
    id: 'student-union-president',
    period: { zh: '曾任', en: 'Formerly' },
    title: { zh: '学生会主席', en: 'President of the Student Union' },
    detail: { zh: '', en: '' },
    kind: 'work',
  },
  {
    id: 'party-branch-deputy',
    period: { zh: '现任', en: 'Current' },
    title: { zh: '本科生党支部副书记', en: 'Deputy Secretary of the Undergraduate Party Branch' },
    detail: { zh: '', en: '' },
    kind: 'work',
  },
  {
    id: 'new-youth-editor',
    period: { zh: '—', en: '—' },
    title: { zh: '「北大新青年」深度写作中心 主编', en: 'Editor-in-Chief, "PKU New Youth" In-depth Writing Center' },
    detail: { zh: '', en: '' },
    kind: 'media',
  },
  {
    id: 'youth-league-volunteer',
    period: { zh: '—', en: '—' },
    title: { zh: '团委社会实践与志愿工作部 部长', en: 'Head of Social Practice & Volunteer Work, Youth League Committee' },
    org: { zh: '北京大学公共卫生学院团委', en: 'Youth League Committee, Peking University School of Public Health' },
    detail: { zh: '', en: '' },
    kind: 'work',
  },
  {
    id: 'global-model-who',
    period: { zh: '2025 年 10 月', en: 'October 2025' },
    title: { zh: 'Global Model WHO · 模拟世界卫生大会', en: 'Global Model WHO' },
    org: {
      zh: '世界卫生组织、世界联合国协会联合会；瑞士 WHO 参访',
      en: 'WHO & World Federation of United Nations Associations; WHO visit in Switzerland',
    },
    detail: {
      zh: '参加 2025 年度 Global Model WHO，赴瑞士参访世界卫生组织；用英语撰写公共卫生政策立场文件并作大会发言。',
      en: 'Participated in the 2025 Global Model WHO and visited the World Health Organization in Switzerland; wrote a public health policy position paper in English and spoke at the assembly.',
    },
    kind: 'global',
  },

]

export const honors: HonorItem[] = [
  { id: 'h1', year: '2026', title: { zh: '2025–2026 学年北京大学三好学生', en: 'Peking University "Three-Good" Student, 2025–2026' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'scholarship' },
  { id: 'h2', year: '2026', title: { zh: '2025–2026 学年度北京大学优秀医学生二等奖学金', en: 'Outstanding Medical Student Scholarship (Second Prize), 2025–2026' }, org: { zh: '北京大学医学部', en: 'Peking University Health Science Center' }, group: 'scholarship' },
  { id: 'h3', year: '2025', title: { zh: '2024–2025 学年北京大学三好学生', en: 'Peking University "Three-Good" Student, 2024–2025' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'scholarship' },
  { id: 'h4', year: '2025', title: { zh: '2024–2025 学年度北京大学优秀医学生三等奖学金', en: 'Outstanding Medical Student Scholarship (Third Prize), 2024–2025' }, org: { zh: '北京大学医学部', en: 'Peking University Health Science Center' }, group: 'scholarship' },
  { id: 'h5', year: '2024', title: { zh: '2023–2024 学年北京大学优秀学生干部', en: 'Outstanding Student Cadre, 2023–2024' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'scholarship' },
  { id: 'h6', year: '2024', title: { zh: '2023–2024 学年度北京大学优秀医学生二等奖学金', en: 'Outstanding Medical Student Scholarship (Second Prize), 2023–2024' }, org: { zh: '北京大学医学部', en: 'Peking University Health Science Center' }, group: 'scholarship' },
  { id: 'h7', year: '2023', title: { zh: '2022–2023 学年北京大学三好学生', en: 'Peking University "Three-Good" Student, 2022–2023' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'scholarship' },
  { id: 'h8', year: '2023', title: { zh: '2022–2023 学年北京大学招商证券奖学金', en: 'China Merchants Securities Scholarship, 2022–2023' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'scholarship' },
  { id: 'h9', year: '2026', title: { zh: '2025–2026 年度北京大学官方微博微信学生团队优秀记者标兵', en: 'Outstanding Student Journalist, PKU Official Weibo & WeChat Student Team, 2025–2026' }, org: { zh: '北京大学党委宣传部、北京大学融媒体中心', en: 'PKU Publicity Department & Integrated Media Center' }, group: 'media' },
  { id: 'h9b', year: '—', title: { zh: '所写文章获教育部思政建设公众号「十佳」原创推文', en: 'An article selected as a "Top Ten" original post by the Ministry of Education’s ideological and political education account' }, org: { zh: '教育部思政建设公众号', en: 'Ministry of Education ideological and political education account' }, group: 'media' },
  { id: 'h10', year: '2025', title: { zh: '2024 年度优秀团干部', en: 'Outstanding Youth League Cadre, 2024' }, org: { zh: '共青团北京大学医学部委员会', en: 'Youth League Committee, PKU Health Science Center' }, group: 'service' },
  { id: 'h11', year: '2025', title: { zh: '2023–2024 学年北京大学优秀团支部书记', en: 'Outstanding Youth League Branch Secretary, 2023–2024' }, org: { zh: '共青团北京大学委员会', en: 'Youth League Committee, Peking University' }, group: 'service' },
  { id: 'h12', year: '2023', title: { zh: '2022–2023 学年学生暑期社会实践先进个人奖', en: 'Outstanding Individual, Summer Social Practice, 2022–2023' }, org: { zh: '共青团北京大学委员会', en: 'Youth League Committee, Peking University' }, group: 'service' },
  { id: 'h13', year: '2026', title: { zh: '第三十四届「挑战杯」跨学科学生课外学术科技作品竞赛三等奖 ·《气候变化健康影响的代际不平等研究——以热浪暴露为例》', en: 'Third Prize, 34th Challenge Cup Interdisciplinary Competition · "Intergenerational Inequality in the Health Impacts of Climate Change: Heatwave Exposure"' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'research' },
  { id: 'h14', year: '2025', title: { zh: '第三十三届「挑战杯」特别贡献奖竞赛三等奖 ·《数据融合与技术赋能下的药物警戒数字化转型：罕见病领域的机遇与挑战》', en: 'Third Prize, 33rd Challenge Cup Special Contribution Award · "Digital Transformation of Pharmacovigilance through Data Fusion"' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'research' },
  { id: 'h15', year: '2025', title: { zh: '第三十三届「挑战杯」五四青年科学奖竞赛三等奖 ·《「三医联动」背景下数字健康平台构建理论探索》', en: 'Third Prize, 33rd Challenge Cup May Fourth Youth Science Award · "Theoretical Exploration of Digital Health Platform Construction"' }, org: { zh: '北京大学', en: 'Peking University' }, group: 'research' },
]

export const honorGroups = [
  { id: 'scholarship', label: { zh: '奖学金与荣誉', en: 'Scholarships & honours' } },
  { id: 'media', label: { zh: '校园媒体', en: 'Campus media' } },
  { id: 'service', label: { zh: '团学与社会实践', en: 'Student work & social practice' } },
  { id: 'research', label: { zh: '科研竞赛', en: 'Research competitions' } },
] as const

export const researchSkills: L[] = [
  { zh: '系统综述与 Meta 分析（含横断历史 Meta 分析）', en: 'Systematic review & meta-analysis (including cross-temporal meta-analysis)' },
  { zh: '卫生政策与卫生体系研究、智库专题报告撰写', en: 'Health policy & health systems research; think-tank report writing' },
  { zh: '统计分析与 R 语言（Logistic 回归、横断面数据分析、预测模型程序包）', en: 'Statistical analysis & R (Logistic regression, cross-sectional data, prediction model packages)' },
  { zh: '实施性研究框架分析（CFIR 2.0）与定性资料编码', en: 'Implementation research framing (CFIR 2.0) and qualitative coding' },
  { zh: '学术写作、文献检索与资料管理', en: 'Academic writing, literature search and reference management' },
  { zh: '定性分析与文献工具：NVivo、EndNote、PubMed、Web of Science', en: 'Qualitative & literature tools: NVivo, EndNote, PubMed, Web of Science' },
]

export const techSkills: L[] = [
  { zh: 'AI 辅助编程与产品原型开发', en: 'AI-assisted programming and product prototyping' },
  { zh: 'React / TypeScript / Vite / Tailwind CSS 静态站点开发', en: 'Static site development with React / TypeScript / Vite / Tailwind CSS' },
  { zh: 'AIGC 健康科普视频制作（即梦、可灵、豆包等工具）', en: 'AIGC health communication video production (Jimeng, Kling, Doubao and others)' },
  { zh: 'Prompt 设计与医学信息质量控制', en: 'Prompt design and medical information quality control' },
  { zh: '结构化内容管理（Markdown / JSON）与静态部署', en: 'Structured content management (Markdown / JSON) and static deployment' },
  { zh: 'AI 工具：ChatGPT、DeepSeek、豆包、WorkBuddy，用于资料整理、内容生成与辅助编程', en: 'AI tools: ChatGPT, DeepSeek, Doubao, WorkBuddy for material organisation, content generation and assisted programming' },
]
