import type { ResearchItem } from './types'
import { externalLinks } from './site'

// 研究条目：只收录用户已确认或从所提供材料可核实的信息。
// 论文字段（期刊 / 年份 / 卷期 / DOI / 摘要 / 结果）取自所提供的正式发表 PDF。
// 空字符串字段 = 尚未提供，预览显示「待补充」，正式发布自动隐藏。
export const research: ResearchItem[] = [
  // ---------- Publications ----------
  {
    id: 'cross-temporal-meta',
    category: 'publications',
    status: 'published',
    title: {
      zh: '中国单亲家庭青少年抑郁症状在过去 25 年间呈下降趋势：一项横断历史 Meta 分析（中文译名）',
      en: 'Depressive symptoms among Chinese adolescents from single parent families present a downward trend in the past 25 years: A cross-temporal meta-analysis',
    },
    authors:
      'Xiaohan Liu, Sijia Guo, Mingyu Zhang, Ning Huang, Yongqi Huang, La Mang, Siying Zhu, Jing Guo',
    year: '2024',
    venue: { zh: 'Asian Journal of Psychiatry', en: 'Asian Journal of Psychiatry' },
    volume: '102, 104288',
    doi: '10.1016/j.ajp.2024.104288',
    link: externalLinks.metaDoi,
    abstract: {
      zh: '研究纳入 109 篇文献，采用横断历史 Meta 分析考察中国单亲家庭青少年抑郁症状随年代的变化趋势，并分析与宏观社会因素的关联。结果显示，过去 25 年间该群体抑郁症状水平呈逐年下降趋势；经济状况、出生率、家庭规模、城镇化水平、失业率与离婚率等宏观因素与抑郁症状存在不同方向的关联。',
      en: 'We involved 109 studies in a cross-temporal meta-analysis to scrutinize evolving trends of depressive symptoms among Chinese adolescents from single-parent families and to explore related social factors. Over the past 25 years, the prevalence of depressive symptoms in this group has annually declined. Macro-level factors such as economic instability, policy dynamics, and shifting attitudes towards marriage were correlated with depressive symptoms.',
    },
    background: {
      zh: '近几十年青少年抑郁症状整体加剧，单亲家庭青少年通常被认为面临更高的心理健康风险；与此同时，经济发展、生育政策调整与文化开放也可能提升这一群体的适应能力。',
      en: 'Depressive symptoms among adolescents have intensified in recent decades, and those from single-parent homes are presumed to face heightened mental health risks. Economic growth, fertility policy reforms and cultural openness, however, may have enhanced their adaptability.',
    },
    question: {
      zh: '中国单亲家庭青少年的抑郁症状随社会变迁如何变化，哪些宏观社会因素与之相关？',
      en: 'How have depressive symptoms among Chinese adolescents from single-parent families changed over time, and which macro-level social factors are associated with these changes?',
    },
    methods: {
      zh: '系统检索 2001 至 2023 年文献，最终纳入 109 篇研究，总样本量 133,728。采用横断历史 Meta 分析方法，对样本量、均值、阳性率与标准差进行编码，并将结果与经济水平、出生率、家庭规模、城镇化水平、失业率、离婚率等宏观指标进行当年与滞后 5 年的关联分析。',
      en: 'Literature published between 2001 and 2023 was systematically searched; 109 studies were included (total sample size 133,728). A cross-temporal meta-analysis was conducted, coding sample size, means, positive rates and standard deviations, and linking the results to macro indicators including economic status, birth rate, household size, urbanization, unemployment and divorce rates, both for the current year and with a five-year lag.',
    },
    results: {
      zh: '过去 25 年单亲家庭青少年抑郁症状呈逐年下降趋势。经济水平在当年与 5 年前均与抑郁症状负相关；出生率、家庭规模与城镇化水平呈负向关联；失业率在 5 年前呈负相关、当年呈正相关。',
      en: 'The prevalence of depressive symptoms declined annually over the past 25 years. Economic status was negatively correlated with depressive symptoms both in the current year and five years prior; birth rate, household size and urbanization level showed negative associations; the unemployment rate was negatively correlated five years apart but positively in the current year.',
    },
    contribution: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
    cover: 'images/research-meta.png',
  },
  {
    id: 'lifestyle-college-students',
    category: 'publications',
    status: 'published',
    title: {
      zh: '生活方式对大学生超重肥胖与血压偏高及其共病的影响',
      en: 'Influence of lifestyle on overweight and obesity, abnormally high blood pressure and their morbidity among college students in northern China',
    },
    authors:
      '蔡炳耀, 曹颖, 朱思颖, 曹达, 蒋家诺, 董彦会, 马军 (CAI Bingyao, CAO Ying, ZHU Siying, CAO Da, JIANG Jianuo, DONG Yanhui, MA Jun)',
    year: '2024',
    venue: { zh: '中国儿童保健杂志', en: 'Chinese Journal of Child Health Care' },
    volume: '32(11), 文章编号 1008-6579(2024)11-1179-07',
    doi: '10.11852/zgetbjzz2024-0363',
    link: externalLinks.lifestyleDoi,
    abstract: {
      zh: '了解 2021 年我国内蒙古大学生中肥胖、血压偏高及其共病的检出情况，并分析生活方式因素对疾病发生的影响，为当地高校慢性病防治工作提供科学依据。结论：充足睡眠是超重肥胖、血压偏高及共病的保护因素，吸烟和饮酒则是危险因素。',
      en: 'To understand the prevalence of obesity, elevated blood pressure and their comorbidity among college students in Inner Mongolia in 2021, and to analyse the influence of lifestyle factors. Adequate sleep and sufficient physical activity were protective factors, while smoking and alcohol use were risk factors.',
    },
    background: {
      zh: '高校学生慢性病及相关危险因素的分布存在性别、年级与学校类型差异，需要基于本地体检与问卷数据给出针对性的防治依据。',
      en: 'The distribution of chronic conditions and related risk factors among college students varies by gender, grade and institution type, calling for evidence from local examination and survey data.',
    },
    question: {
      zh: '生活方式因素如何影响大学生超重肥胖、血压偏高及二者共病？',
      en: 'How do lifestyle factors influence overweight/obesity, elevated blood pressure and their comorbidity among college students?',
    },
    methods: {
      zh: '2021 年 10 至 11 月，通过体格检查收集内蒙古自治区大学生体格数据，并结合问卷调查了解生活方式。共调查 2,337 名学生，采用描述性统计、χ² 检验、相关性分析与单因素 Logistic 回归筛选因素，再以多因素 Logistic 回归模型调整性别、年级、学校等因素。',
      en: 'From October to November 2021, physical examination data and questionnaire responses were collected from college students in Inner Mongolia. A total of 2,337 students were surveyed. Descriptive statistics, χ² tests, correlation analyses and univariate Logistic regression were used to screen lifestyle factors, followed by multivariate Logistic regression adjusting for gender, grade and school.',
    },
    results: {
      zh: '正常高值血压者占 25.9%，血压偏高者 8.3%，肥胖者 13.7%，共病患者 8.0%。充足睡眠（OR=0.67, 95%CI 0.48–0.94）与充分运动（OR=0.63, 95%CI 0.40–0.97）为共病保护因素；吸烟>1 支/d（OR=1.59, 95%CI 1.03–2.42）与 1 个月内酗酒（OR=1.60, 95%CI 1.02–2.46）为危险因素。',
      en: 'Elevated normal blood pressure was found in 25.9%, high blood pressure in 8.3%, obesity in 13.7% and comorbidity in 8.0%. Adequate sleep (OR=0.67, 95%CI 0.48–0.94) and sufficient exercise (OR=0.63, 95%CI 0.40–0.97) were protective; smoking >1 cigarette/day (OR=1.59, 95%CI 1.03–2.42) and binge drinking within one month (OR=1.60, 95%CI 1.02–2.46) were risk factors.',
    },
    contribution: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
    cover: 'images/research-lifestyle.png',
  },

  // ---------- Policy Reports ----------
  {
    id: 'tri-medical-report',
    category: 'reports',
    status: 'report',
    title: {
      zh: '我国三医数据联动存在问题及下一步建议',
      en: 'Problems and Next-step Recommendations for Data Linkage across Medical Care, Health Insurance and Pharmaceutical Sectors in China (translated title)',
    },
    year: '2025',
    venue: {
      zh: '北京大学公共卫生与重大疫情防控战略研究中心 · 智库专题报告',
      en: 'Peking University Center for Public Health and Major Epidemic Prevention and Control Strategy · Think Tank Report',
    },
    volume: '2025 年第 03 期（总第 054 期） / 2025, No. 03 (Total No. 054)',
    background: {
      zh: '医疗、医保、医药三医数据联动是三医协同治理的基础，实践中仍存在组织、业务、制度与执行层面的衔接问题。',
      en: 'Data linkage across medical care, health insurance and pharmaceuticals underpins coordinated governance, yet organisational, operational, institutional and implementation gaps remain.',
    },
    question: {
      zh: '三医数据联动的实施困境集中体现在哪些维度，下一阶段可以如何推进？',
      en: 'Which dimensions capture the implementation barriers of tri-sectoral data linkage, and what should come next?',
    },
    methods: {
      zh: '以 CFIR 2.0 实施性研究框架为分析视角，对素材叠加「医疗 / 医保 / 医药」三医身份与「组织协同 / 业务协同 / 制度保障 / 执行保障」四维双标签，形成矩阵交叉表用于问题归纳与热力图呈现。',
      en: 'Using the CFIR 2.0 implementation research framework, materials were double-coded along three sector identities (medical care, insurance, pharmaceuticals) and four dimensions (organisational coordination, operational coordination, institutional safeguards, implementation safeguards), producing a cross-matrix for problem mapping.',
    },
    results: {
      zh: '形成智库专题报告一篇，从组织协同、业务协同、制度保障、执行保障四个维度归纳三医数据联动的问题并提出建议。报告全文不公开。',
      en: 'A think-tank report was produced, summarising problems and recommendations along organisational coordination, operational coordination, institutional safeguards and implementation safeguards. The full text is not publicly available.',
    },
    contribution: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
    cover: 'images/research-tri-report.png',
  },

  // ---------- Research Projects ----------
  {
    id: 'shijingshan-chc',
    category: 'projects',
    status: 'ongoing',
    title: {
      zh: '石景山区社区卫生服务研究',
      en: 'Community Health Services in Shijingshan District',
    },
    background: {
      zh: '以北京市石景山区社区卫生服务为对象开展的研究。',
      en: 'A study of community health services in Shijingshan District, Beijing.',
    },
    question: {
      zh: '三类机构在六项服务的提供率与使用率上有何差异，提供者积极性、使用者满意度与收入之间如何关联？',
      en: 'How do three types of institutions differ in the provision and use of six services, and how are provider motivation, user satisfaction and income related?',
    },
    methods: {
      zh: '用 R 清洗 1,428 份居民问卷及工作人员调查数据，核对机构分类、年龄及慢病编码；比较三类机构六项服务的提供率与使用率；编写带注释的 R 脚本并制作三线表。',
      en: 'Cleaned 1,428 resident questionnaires and staff survey records in R, checking institution type, age and chronic disease coding; compared provision and use rates of six services across three institution types; wrote annotated R scripts and produced three-line tables.',
    },
    contribution: {
      zh: '承担数据分析，完成数据清洗、统计分析与结果汇报。',
      en: 'Led data analysis: cleaning, statistical analysis and reporting of results.',
    },
    results: {
      zh: '分别分析提供者积极性和使用者满意度，并分析收入与工作积极性的关联，撰写结果解读。',
      en: 'Analysed provider motivation and user satisfaction, examined the association between income and work motivation, and wrote the interpretation of results.',
    },
    reflection: { zh: '', en: '' },
  },
  {
    id: 'cdc-hospital-review',
    category: 'projects',
    status: 'ongoing',
    title: {
      zh: '疾控机构与医疗机构合作模式系统综述',
      en: 'A Systematic Review of Collaboration Models between Disease Control and Medical Institutions',
    },
    background: {
      zh: '围绕疾控机构与医疗机构合作模式开展的系统综述。',
      en: 'A systematic review of collaboration models between disease control institutions and medical institutions.',
    },
    question: {
      zh: '疾控与医疗机构在传染病和慢性病防控中有哪些合作模式？',
      en: 'What collaboration models exist between disease control institutions and medical institutions for infectious and chronic disease control?',
    },
    methods: {
      zh: '系统综述方法，纳入 24 篇中英文研究。',
      en: 'Systematic review methodology, including 24 Chinese and English studies.',
    },
    contribution: {
      zh: '参与证据综合，完成文献纳入与合作模式比较。',
      en: 'Contributed to evidence synthesis: study inclusion and comparison of collaboration models.',
    },
    results: {
      zh: '比较疾控与医疗机构在传染病和慢性病防控中的合作模式。',
      en: 'Compared collaboration models between disease control and medical institutions in infectious and chronic disease control.',
    },
    reflection: { zh: '', en: '' },
  },
  {
    id: 'tri-medical-platform-research',
    category: 'projects',
    status: 'ongoing',
    title: {
      zh: '三医联动数字健康平台研究',
      en: 'Research on a Digital Health Platform under Tri-sectoral Coordination',
    },
    background: {
      zh: '围绕「三医联动」背景下数字健康平台的构建开展理论探索，并与三医数据联动政策研究相互衔接。',
      en: 'A theoretical exploration of digital health platforms under tri-sectoral coordination, connected to parallel policy work on data linkage.',
    },
    results: {
      zh: '相关作品《「三医联动」背景下数字健康平台构建理论探索》获 2025 年 6 月北京大学第三十三届「挑战杯」五四青年科学奖竞赛三等奖。',
      en: 'The related work "Theoretical Exploration of Digital Health Platform Construction under Tri-sectoral Coordination" received a Third Prize in the May Fourth Youth Science Award Competition of Peking University’s 33rd Challenge Cup, June 2025.',
    },
    question: { zh: '', en: '' },
    methods: { zh: '', en: '' },
    contribution: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
  },
  {
    id: 'lung-cancer-r-package',
    category: 'projects',
    status: 'ongoing',
    title: {
      zh: '肺癌预测模型 R 程序包开发',
      en: 'An R Package for Lung Cancer Prediction Models',
    },
    background: {
      zh: '以 R 语言程序包形式整理与实现肺癌预测模型。',
      en: 'Implementing and packaging lung cancer prediction models in R.',
    },
    methods: {
      zh: 'R 语言程序包开发。',
      en: 'R package development.',
    },
    question: { zh: '', en: '' },
    contribution: { zh: '', en: '' },
    results: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
  },
  {
    id: 'college-weight-bp',
    category: 'projects',
    status: 'published',
    title: {
      zh: '大学生超重肥胖与血压研究',
      en: 'Overweight, Obesity and Blood Pressure among College Students',
    },
    background: {
      zh: '基于 2021 年内蒙古大学生体格检查与生活方式问卷，分析超重肥胖、血压偏高及其共病的影响因素；成果已发表于《中国儿童保健杂志》。',
      en: 'Based on 2021 physical examination and lifestyle survey data from college students in Inner Mongolia, analysing overweight/obesity, elevated blood pressure and their comorbidity; published in the Chinese Journal of Child Health Care.',
    },
    methods: {
      zh: '描述性统计、χ² 检验、相关性分析、单因素与多因素 Logistic 回归（调整性别、年级、学校）。样本量 2,337。',
      en: 'Descriptive statistics, χ² tests, correlation analysis, univariate and multivariate Logistic regression (adjusting for gender, grade and school). Sample size 2,337.',
    },
    results: {
      zh: '充足睡眠（OR=0.67）与充分运动（OR=0.63）为共病保护因素，吸烟（OR=1.59）与 1 个月内酗酒（OR=1.60）为危险因素。详见已发表论文《生活方式对大学生超重肥胖与血压偏高及其共病的影响》。',
      en: 'Adequate sleep (OR=0.67) and sufficient exercise (OR=0.63) were protective; smoking (OR=1.59) and binge drinking (OR=1.60) were risk factors. See the published paper for details.',
    },
    question: { zh: '', en: '' },
    contribution: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
  },
  {
    id: 'adolescent-depression-meta',
    category: 'projects',
    status: 'published',
    title: {
      zh: '青少年单亲家庭抑郁症状 Meta 分析',
      en: 'A Cross-temporal Meta-analysis of Depressive Symptoms among Adolescents from Single-parent Families',
    },
    background: {
      zh: '以横断历史 Meta 分析方法考察中国单亲家庭青少年抑郁症状随年代的变化；成果已发表于 Asian Journal of Psychiatry。',
      en: 'Examining cohort changes in depressive symptoms among Chinese adolescents from single-parent families using cross-temporal meta-analysis; published in the Asian Journal of Psychiatry.',
    },
    methods: {
      zh: '检索 2001 至 2023 年文献，纳入 109 篇研究（总样本 133,728），编码样本量、均值、阳性率与标准差，并关联宏观社会指标。',
      en: 'Searching literature from 2001 to 2023, including 109 studies (total sample 133,728), coding sample size, means, positive rates and standard deviations, and linking to macro social indicators.',
    },
    results: {
      zh: '过去 25 年该群体抑郁症状呈逐年下降趋势，并与经济、生育政策、城镇化、失业率、离婚率等宏观因素相关。',
      en: 'Depressive symptoms declined annually over the past 25 years and were associated with macro factors including economic conditions, fertility policy, urbanization, unemployment and divorce rates.',
    },
    question: { zh: '', en: '' },
    contribution: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
  },

  // ---------- Ongoing Research ----------
  {
    id: 'primary-care-satisfaction',
    category: 'ongoing',
    status: 'unconfirmed',
    title: {
      zh: '基层卫生人员工作满意度与患者满意度的关系：卫生服务质量感知的跨层次中介作用',
      en: 'Job Satisfaction among Primary Health Workers and Patient Satisfaction: The Cross-level Mediating Role of Perceived Quality of Care (translated title)',
    },
    background: {
      zh: '该题目见于本人研究生阶段申请材料的「论文和报告」清单。发表状态、期刊、年份与 DOI 均未经确认，故不列于此，待本人确认后补充。',
      en: 'This title appears in the publication list of the graduate-stage application materials. Publication status, journal, year and DOI are unconfirmed and therefore not listed here, pending confirmation.',
    },
    question: { zh: '', en: '' },
    methods: { zh: '', en: '' },
    contribution: { zh: '', en: '' },
    results: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
  },
  {
    id: 'graduate-research',
    category: 'ongoing',
    status: 'ongoing',
    title: {
      zh: '硕士阶段研究（北京大学中国卫生发展研究中心）',
      en: 'Graduate Research (China Center for Health Development Studies, Peking University)',
    },
    background: {
      zh: '已进入二级学科培养阶段，硕士阶段导师已确定，具体研究方向与课题待补充。',
      en: 'Now entering the secondary-discipline stage with a confirmed graduate supervisor; specific research direction to be added.',
    },
    question: { zh: '', en: '' },
    methods: { zh: '', en: '' },
    contribution: { zh: '', en: '' },
    results: { zh: '', en: '' },
    reflection: { zh: '', en: '' },
    pending: true,
  },
]

export const researchCategories = [
  { id: 'publications', label: { zh: '已发表论文', en: 'Publications' } },
  { id: 'projects', label: { zh: '科研项目', en: 'Research Projects' } },
  { id: 'reports', label: { zh: '政策报告', en: 'Policy Reports' } },
  { id: 'ongoing', label: { zh: '研究中', en: 'Ongoing Research' } },
] as const

export const statusLabels = {
  published: { zh: '已发表', en: 'Published' },
  accepted: { zh: '已录用', en: 'Accepted' },
  submitted: { zh: '在投', en: 'Under review' },
  ongoing: { zh: '研究中', en: 'Ongoing' },
  report: { zh: '智库报告', en: 'Policy report' },
  unconfirmed: { zh: '状态待确认', en: 'Status unconfirmed' },
} as const
