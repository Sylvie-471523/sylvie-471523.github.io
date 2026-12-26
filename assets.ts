import type { ImageAsset } from './types'

// 图片清单（内容真实性与可维护性的关键）：
// 1. 把真实照片/截图压缩后放进 public/ 下对应路径；
// 2. 把该条 available 改为 true，并核对 alt；
// 3. 未提供的图片在数据文件里仍保留路径，但预览显示「待补充」占位，正式发布自动隐藏。
// 压缩建议（macOS）：sips -s format jpeg -Z 1400 input.jpg --out public/images/portrait.jpg
export const imageAssets: ImageAsset[] = [
  {
    key: 'portrait',
    src: 'images/portrait.jpg',
    alt: { zh: '朱思颖在日内瓦世界卫生组织总部前', en: 'Sylvie Zhu at WHO headquarters in Geneva' },
    available: true,
    note: { zh: '首页首屏大幅个人照片：WHO 总部国旗前', en: 'Hero portrait: in front of the flags at WHO headquarters' },
  },
  {
    key: 'about',
    src: 'images/about.jpg',
    alt: { zh: '朱思颖在 WHO 会议室发言', en: 'Sylvie Zhu speaking at a WHO meeting room' },
    available: true,
    note: { zh: 'About 页编辑式配图：WHO 会议发言', en: 'Editorial image for About: speaking at WHO' },
  },
  {
    key: 'beyond-1',
    src: 'images/beyond-01.jpg',
    alt: { zh: '青海湖环湖骑行途中的日出', en: 'Sunrise during a solo cycling trip around Qinghai Lake' },
    available: true,
    note: { zh: 'Beyond 画廊 01：青海湖环湖骑行', en: 'Beyond gallery 01: cycling around Qinghai Lake' },
  },
  {
    key: 'beyond-2',
    src: 'images/beyond-02.jpg',
    alt: { zh: '旅行与摄影作品', en: 'Travel and photography' },
    available: false,
    note: { zh: 'Beyond 画廊 02', en: 'Beyond gallery 02' },
  },
  {
    key: 'beyond-3',
    src: 'images/beyond-03.jpg',
    alt: { zh: 'WHO 会议室发言现场', en: 'Speaking at a WHO meeting' },
    available: true,
    note: { zh: 'Beyond 画廊 03：国际交流现场', en: 'Beyond gallery 03: international exchange' },
  },
  {
    key: 'beyond-4',
    src: 'images/beyond-04.jpg',
    alt: { zh: 'WHO 总部国旗前的留影', en: 'Portrait in front of the flags at WHO headquarters' },
    available: true,
    note: { zh: 'Beyond 画廊 04：日内瓦', en: 'Beyond gallery 04: Geneva' },
  },
  {
    key: 'beyond-5',
    src: 'images/beyond-05.jpg',
    alt: { zh: '在 WHO 参加全球南方智库论坛', en: 'At a think-tank forum during the WHO visit' },
    available: true,
    note: { zh: 'Beyond 画廊 05：WHO 参访期间（原图分辨率较低，建议补原图）', en: 'Beyond gallery 05: during the WHO visit (low-resolution source, consider replacing)' },
  },
  {
    key: 'beyond-6',
    src: 'images/beyond-06.jpg',
    alt: { zh: '旅行与摄影作品', en: 'Travel and photography' },
    available: false,
    note: { zh: 'Beyond 画廊 06', en: 'Beyond gallery 06' },
  },
  {
    key: 'project-xplan',
    src: 'images/project-xplan.png',
    alt: { zh: '小北X计划项目管理网站截图', en: 'Screenshot of the PKU X admin site' },
    available: false,
    note: { zh: '项目一截图', en: 'Screenshot for project 01' },
  },
  {
    key: 'project-tri',
    src: 'images/project-tri.png',
    alt: { zh: '三医联动数字健康平台截图', en: 'Screenshot of the tri-medical digital health platform' },
    available: false,
    note: { zh: '项目二截图', en: 'Screenshot for project 02' },
  },
  {
    key: 'project-study',
    src: 'images/project-study.png',
    alt: { zh: 'AI 辅助学习与复习资料平台截图', en: 'Screenshot of the AI-assisted study platform' },
    available: false,
    note: { zh: '项目三截图', en: 'Screenshot for project 03' },
  },
  {
    key: 'project-menopause',
    src: 'images/project-menopause.png',
    alt: { zh: '《更年期，不是忍过去的》三集短剧的封面与播放界面', en: 'Covers and playback cards of the three-episode short drama' },
    available: true,
    note: { zh: '项目四：三集短剧封面与片长截图', en: 'Project 04: covers and durations of the three episodes' },
  },
  {
    key: 'research-meta',
    src: 'images/research-meta.png',
    alt: { zh: '横断历史 Meta 分析研究图表', en: 'Figure from the cross-temporal meta-analysis' },
    available: false,
    note: { zh: '研究详情页图表：单亲家庭青少年抑郁症状 Meta 分析', en: 'Research figure: adolescent depression meta-analysis' },
  },
  {
    key: 'research-lifestyle',
    src: 'images/research-lifestyle.png',
    alt: { zh: '大学生超重肥胖与血压研究图表', en: 'Figure from the college student lifestyle study' },
    available: false,
    note: { zh: '研究详情页图表：大学生生活方式研究', en: 'Research figure: college student lifestyle study' },
  },
  {
    key: 'research-tri-report',
    src: 'images/research-tri-report.png',
    alt: { zh: '三医数据联动研究图表', en: 'Figure on tri-sectoral data linkage' },
    available: false,
    note: { zh: '政策报告页图表：三医数据联动矩阵', en: 'Policy report figure: data linkage matrix' },
  },
  {
    key: 'story-1',
    src: 'images/story-01.jpg',
    alt: { zh: '北京论坛报道现场', en: 'At the Beijing Forum, covering the event' },
    available: true,
    note: { zh: '文章封面 01：参加论坛报道（原图分辨率较低，建议补原图）', en: 'Article cover 01: Beijing Forum coverage (low-resolution source, consider replacing)' },
  },
  {
    key: 'story-2',
    src: 'images/story-02.jpg',
    alt: { zh: '报道封面', en: 'Article cover' },
    available: false,
    note: { zh: '文章封面 02', en: 'Article cover 02' },
  },
  {
    key: 'story-3',
    src: 'images/story-03.jpg',
    alt: { zh: '报道封面', en: 'Article cover' },
    available: false,
    note: { zh: '文章封面 03', en: 'Article cover 03' },
  },
  {
    key: 'story-4',
    src: 'images/story-04.jpg',
    alt: { zh: '报道封面', en: 'Article cover' },
    available: false,
    note: { zh: '文章封面 04', en: 'Article cover 04' },
  },
]

export function isImageAvailable(src?: string): boolean {
  if (!src) return false
  return imageAssets.some((a) => a.src === src && a.available)
}

export function imageAlt(src: string, lang: 'zh' | 'en'): string {
  const a = imageAssets.find((x) => x.src === src)
  return a ? a.alt[lang] : ''
}

// 简历 PDF：把公开版本放到 public/cv/sylvie-zhu-cv.pdf 后改为 true
export const cv = {
  src: 'cv/sylvie-zhu-cv.pdf',
  available: false,
}
