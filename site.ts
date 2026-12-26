import type { L } from './types'

export const site = {
  nameZh: '朱思颖',
  nameEn: 'Sylvie Zhu',
  email: '2210306237@stu.pku.edu.cn',
  school: { zh: '北京大学', en: 'Peking University' } as L,
  college: {
    zh: '公共卫生学院',
    en: 'School of Public Health, Peking University',
  } as L,
  program: {
    zh: '预防医学（七年制本硕连读）· 2022 级',
    en: 'Preventive Medicine (7-year BS/MS program) · Class of 2022',
  } as L,
  nextStage: {
    zh: '2027 年 9 月将正式进入研究生一年级，在北京大学中国卫生发展研究中心继续学习，硕士阶段导师已确定',
    en: 'Starting the first year of graduate study in September 2027 at the China Center for Health Development Studies, Peking University, with a confirmed supervisor',
  } as L,
  subtitle: 'Public Health · Health Policy · AI',
  tagline: {
    zh: '在医学、技术与人文的交叉处，探索更多可能。',
    en: 'At the intersection of medicine, technology, and the humanities, exploring what is possible.',
  } as L,
  intro: {
    zh: '北京大学公共卫生学院预防医学专业学生，关注卫生政策、数字健康与人工智能，热衷于将研究问题转化为具体的实践。',
    en: 'A preventive medicine student at Peking University School of Public Health, working across health policy, digital health and artificial intelligence, and drawn to turning research questions into concrete practice.',
  } as L,
  interests: [
    'Health Policy',
    'Public Health',
    'Digital Health',
    'Medical Artificial Intelligence',
    'Health Communication',
  ],
  nav: [
    { id: 'home', label: { zh: '首页', en: 'Home' } as L, path: '/' },
    { id: 'about', label: { zh: '关于我', en: 'About' } as L, path: '/about' },
    { id: 'research', label: { zh: '学术研究', en: 'Research' } as L, path: '/research' },
    { id: 'projects', label: { zh: '项目实践', en: 'Projects' } as L, path: '/projects' },
    { id: 'stories', label: { zh: '写作与传播', en: 'Stories' } as L, path: '/stories' },
    { id: 'beyond', label: { zh: '生活与探索', en: 'Beyond' } as L, path: '/beyond' },
  ],
}

// 真实外部链接集中管理，避免散落在组件中
export const externalLinks = {
  xplan: 'https://sylvie-471523.github.io/PKU-X-admin/',
  triMedical:
    'https://www.workbuddy.cn/space/d/DToqucmIO3R90ypz1iDz15?shareId=a4d895d4-b7d9-4b79-b277-2af185f32fff&activity_share_code=2879546985f29f2de17a934da8de2e6e&ext2=copy_link',
  studyPlatform: 'https://c37fdb399043441483001ab316c87d64.app.codebuddy.work',
  metaDoi: 'https://doi.org/10.1016/j.ajp.2024.104288',
  lifestyleDoi: 'https://doi.org/10.11852/zgetbjzz2024-0363',
}
