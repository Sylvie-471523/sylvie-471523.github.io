# Sylvie Zhu 朱思颖 · 个人学术主页

融合学术主页、数字产品作品集、媒体作品集与生活记录的静态个人网站。

> 内容与代码分离：所有文字、论文、项目、文章、图片位与经历都在 `src/data/` 里，改内容不用碰组件。
> 默认中文，可切换英文；两种语言都是完整内容，不是机翻占位。

---

## 一、快速开始

需要 Node.js 18+（建议 20/22）。

```bash
npm install
npm run dev        # 本地开发，默认 http://localhost:5173
npm run build      # 类型检查 + 构建到 dist/
npm run preview    # 预览构建产物，http://localhost:4173
```

构建产物 `dist/` 是纯静态文件，可直接放到 GitHub Pages、任何静态托管或对象存储上。

## 二、技术栈与设计约定

| 项目 | 方案 |
| --- | --- |
| 框架 | React 18 + TypeScript + Vite 6 |
| 样式 | Tailwind CSS 3（自定义色板与字体栈） |
| 路由 | react-router-dom `HashRouter`（`#/research/...`） |
| 字体 | 英文标题 EB Garamond；英文正文 Inter；中文标题思源宋体/宋体系统栈；中文正文系统黑体栈 |
| 颜色 | 背景 `#FAF9F6`、正文 `#242424`、强调 `#8C1D2C`、灰蓝辅助 `#7C8794` |
| 动效 | 仅滚动渐入、图片悬停缩放、细线展开；`prefers-reduced-motion` 下全部关闭 |
| 存储 | 语言偏好存 localStorage，无数据库、无后端、无付费服务 |

**为什么用 HashRouter**：GitHub Pages 是纯静态托管，不能配置服务器重写规则。Hash 路由保证刷新 `/#/projects/pku-x-admin` 这类独立链接不会 404，也不需要 404.html 回退技巧。代价是社交爬虫对子页面 SEO 有限，因此基础 SEO 集中在首页 `index.html`（title / description / Open Graph / Twitter Card）。若将来换成支持重写规则的托管，可改为 `BrowserRouter`（`src/App.tsx` 一行）并删除 `index.html` 中 `og:url` 的 hash 说明。

## 三、目录结构

```
.
├── index.html                 # SEO / OG / 字体加载
├── public/                    # 原样复制到 dist 的静态资源
│   ├── favicon.svg
│   ├── images/                # 放真实照片与项目截图
│   └── cv/                    # 放公开版简历 PDF
├── src/
│   ├── index.css              # Tailwind 入口 + 版式类 + 动效 + 无障碍
│   ├── i18n.tsx              # 语言切换、UI 文案字典、<html lang> 与 title/description
│   ├── App.tsx               # 路由表
│   ├── components/
│   │   ├── Layout.tsx        # 导航 / 移动菜单 / 页脚 / 跳过链接 / 滚动复位
│   │   └── UI.tsx            # Reveal / ImageFrame / Field / PageHero / TextLink 等
│   ├── pages/                # 6 个主页面 + 3 类详情页 + 404（Contact 已移除，联系信息在页脚）
│   └── data/                 # ★ 内容都在这里
│       ├── types.ts          # 数据结构定义
│       ├── site.ts           # 姓名、学校、品牌语、导航、外部链接
│       ├── about.ts          # 时间线、荣誉、研究技能、AI 技术能力
│       ├── research.ts       # 论文 / 科研项目 / 政策报告 / 研究中
│       ├── projects.ts       # 4 个项目详情
│       ├── stories.ts        # 媒体作品
│       ├── beyond.ts         # 生活与探索、地点索引
│       └── assets.ts         # 图片清单、简历开关
├── .github/workflows/deploy.yml   # 手动触发的 GitHub Pages 部署
└── README.md
```

## 四、如何更新内容

### 1. 中英文成对填写

所有文案字段类型为 `L = { zh: string; en: string }`。**两种语言都要填**。

```ts
title: {
  zh: '一个新的研究项目',
  en: 'A new research project',
},
```

**约定：`zh` 或 `en` 留空字符串 `''`，表示这项信息尚未确认。** 预览时会显示「待补充 / To be added」标注；正式发布时该字段自动隐藏。整条内容若设 `pending: true`，正式发布时整条隐藏。

UI 界面文字（按钮、章节名、字段标签等）在 `src/i18n.tsx` 的 `dict.zh` / `dict.en` 里成对添加，用 `t('key')` 调用。

### 2. 加一篇论文 / 项目 / 文章

打开对应的 `src/data/*.ts`，照现有条目复制一段，填好 `id`（小写英文+连字符，决定详情页地址）与字段即可。列表页、首页精选区、详情页会自动按 id 生成内容。

研究条目的 `status` 必须是以下之一，页面会显示对应中文/英文状态标签：

| 值 | 含义 |
| --- | --- |
| `published` | 已发表 |
| `accepted` | 已录用 |
| `submitted` | 在投 |
| `ongoing` | 研究中 |
| `report` | 智库/政策报告（全文不公开） |
| `unconfirmed` | 状态待确认（不列期刊、年份与 DOI） |

`category` 决定它出现在哪个筛选分类：`publications` / `projects` / `reports` / `ongoing`。

外部链接集中放在 `src/data/site.ts` 的 `externalLinks`，或条目自身的 `link` 字段。内链写 `/projects/xxx`，外链写完整 `https://...`，组件会自动判断用站内跳转还是新窗口打开。

### 3. 加图片（重要）

网站**不会显示任何虚构或生成的照片**。已导入 7 张你提供的真实照片（首屏、About、Beyond 画廊、北京论坛报道封面），在 `src/data/assets.ts` 中标记为 `available: true`；尚未提供的图片位仍是占位状态。

三步添加一张真实照片：

1. 压缩后放进 `public/images/`，文件名与 `src/data/assets.ts` 中 `imageAssets` 的 `src` 一致。
   ```bash
   # macOS 自带，最长边压到 1400px 并转为 jpg
   sips -s format jpeg -Z 1400 原图.jpg --out public/images/portrait.jpg
   ```
   PNG 截图建议用 ImageOptim / pngquant 再压一次；单张建议控制在 300 KB 以内。
2. 在 `src/data/assets.ts` 把该条 `available` 改为 `true`，并核对 `alt` 中英描述。
3. 数据文件里已写好对应 `cover` / `screenshots` 路径，无需再改。

图片组件自带 `loading="lazy"`（首屏主图用 `eager`）与 `decoding="async"`，并用 `aspect-ratio` 预留空间避免布局抖动。

### 4. 放简历 PDF

把**公开版本**简历放到 `public/cv/sylvie-zhu-cv.pdf`，再把 `src/data/assets.ts` 里 `cv.available` 改为 `true`。首页「下载简历」按钮指向 About 页，About 页与页脚会自动出现下载链接；未放简历时正式版不显示该项。

### 5. 改 SEO 与社交分享预览

编辑 `index.html` 中的 `<title>`、`<meta name="description">`、`og:*`、`twitter:*`。部署到真实域名后，把 `og:url` 换成实际地址；如有分享封面图，再加一行 `og:image`（图片放 `public/images/og-cover.jpg`）。`src/i18n.tsx` 会在切换语言时同步更新 `document.title` 与 description。

## 五、「待补充」机制

| 场景 | 命令 | 效果 |
| --- | --- | --- |
| 本地开发 / 交付预览 | `npm run dev` 或 `npm run build` | 显示虚线占位框与「待补充」标注，方便你逐项补素材 |
| 正式发布 | `VITE_SHOW_PENDING=false npm run build` | 自动隐藏所有缺失字段、缺失图片位与 `pending: true` 的条目 |

`.github/workflows/deploy.yml` 已设置 `VITE_SHOW_PENDING: false`，正式部署不会带占位内容。

**结构变更**：按你的确认已移除 Contact 页，导航变成 6 项；邮箱、简历下载与隐私说明集中在页脚，首页「下载简历」改指向 About。Research 页新增「已发表成果」区块，只列两篇正式发表论文，其余成果仍按状态分在筛选分类里。

## 六、部署

**目前没有部署，也没有推送到任何远程仓库。确认前请勿推送。**

### GitHub Pages（推荐）

1. 新建仓库（例如 `sylvie-zhu-site`），把本目录内容推到 `main`。
2. 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
3. 打开 Actions 页，选择 `Deploy to GitHub Pages`，点 **Run workflow**（只配置了手动触发，不会因 push 自动上线）。
4. 站点地址：`https://<用户名>.github.io/<仓库名>/`。因为 `vite.config.ts` 里 `base: './'`，放在子路径也能正常工作。

### 绑定个人域名

1. 在域名服务商处添加 `CNAME` 记录指向 `<用户名>.github.io`。
2. 仓库 Settings → Pages → Custom domain 填入域名，勾选 Enforce HTTPS。
3. 在 `public/` 下新建 `CNAME` 文件，内容只有一行你的域名（GitHub Pages 会把它复制进构建产物）。
4. 更新 `index.html` 的 `og:url`，以及 `src/data/site.ts` 里若有相关链接。

也可以完全不用 GitHub Actions：本地 `VITE_SHOW_PENDING=false npm run build` 后把 `dist/` 整个目录上传到任意静态托管即可。

## 七、真实性与隐私约定

网站只使用你本人说明或所提供材料中可核实的信息：

- **可核实的论文**：*Asian Journal of Psychiatry* 102 (2024) 104288，DOI 10.1016/j.ajp.2024.104288；《中国儿童保健杂志》2024, 32(11)，DOI 10.11852/zgetbjzz2024-0363。期刊、卷期、作者、摘要与研究数据均取自你提供的正式发表 PDF。
- **政策报告**：《我国三医数据联动存在问题及下一步建议》，北京大学公共卫生与重大疫情防控战略研究中心智库专题报告 2025 年第 03 期（总第 054 期）；只列题录，全文不公开。
- **荣誉、竞赛、Global Model WHO**：取自研究生阶段申请表。
- **学生工作与采编经历**：学生会主席、本科生党支部副书记、「北大新青年」深度写作中心主编、公共卫生学院团委社会实践与志愿工作部部长、官微采编部副总编、教育部思政建设公众号「十佳」原创推文，均来自你本人补充。
- **三篇推文**：《剑桥校长北大开讲，获名誉博士！》《「好好吃饭」！〈欢迎来龙餐馆〉主创来北大了！》《初雪落燕园，晚安北大》，标题、链接与发布时间取自 mp.weixin.qq.com 原文页面。
- **生活与运动**：青海湖环湖骑行、骑行徒步跑步滑雪，取自你本人补充；北京论坛报道与 WHO 参访照片为你提供的真实照片。
- **研究生阶段**：2027 年 9 月正式进入研一；导师方向按你的确认只写中心名称，不展开具体方向。
- **未确认状态**：《基层卫生人员工作满意度与患者满意度的关系……》只列题目并标注「状态待确认」，不写期刊、年份与 DOI。
- **未进入网站的隐私信息**：手机号、出生日期、学号、成绩单与具体分数、六级成绩单、获奖证书扫描件、未脱敏科研数据、企业内部资料、具体实习到岗日期。政治面貌不单独展示，通过本科生党支部副书记等学生工作经历自然体现。

添加新内容时请沿用这条规则：**没有确认的信息宁可留空，让「待补充」机制处理，也不要补写。**

## 八、当前待补充素材清单

已完成的部分不再列出。剩余按优先级排列，把文件发来或按第四节步骤放入即可：

1. **项目截图**：`images/project-xplan.png`、`project-tri.png`、`project-study.png`；《更年期，不是忍过去的》视频画面 `project-menopause.png`。
2. **制作手记与课程总结**：用于项目四的「工具比较（即梦/可灵/豆包）、Prompt 设计、失败案例与迭代、医学信息质量控制、最终视频」五个栏目，以及最终视频链接。
3. **研究图表**：`images/research-meta.png`、`research-lifestyle.png`、`research-tri-report.png`；以及各研究项目的「个人贡献」「研究反思」「开发与迭代过程」文字。
4. **Stories 剩余素材**：`images/story-02.jpg`（剑桥校长）、`story-03.jpg`（龙餐馆）、`story-04.jpg`（初雪）封面；德国总统到访北大的原文链接；官微代表作品与人物专访的具体条目、日期与职责。
5. **两张低分辨率原图**：`images/story-01.jpg`（北京论坛报道，208×139）与 `images/beyond-05.jpg`（WHO 参访期间，174×299）目前是缩略图，换成原图会更清晰。
6. **Beyond 画廊剩余图片位**：`images/beyond-02.jpg`、`beyond-06.jpg`；以及旅行、摄影、校园生活、个人随笔几段的文字。
7. **补充信息**：公开版简历 PDF、GitHub 主页地址、其他经确认的公开联系方式；学生会主席与党支部副书记等岗位的职责描述；教育部「十佳」原创推文的获奖年份。

## 九、检查清单（每次改完内容后）

- [ ] `npm run build` 无报错
- [ ] 中英文各点一遍导航与详情页，确认没有漏填的 `zh` / `en`
- [ ] 手机、平板、桌面三种宽度下无横向溢出
- [ ] 所有外链仍可打开，内链跳转正确
- [ ] 新加图片已压缩、已设 `available: true`、已写 `alt`
- [ ] 用 `VITE_SHOW_PENDING=false npm run build` 检查正式版没有占位框
- [ ] 没有把隐私信息写进 `src/data/`

## 十、无障碍与性能

- 语义化标签、跳转主内容链接、`aria-label` / `aria-pressed` / `aria-expanded`、键盘可见焦点样式。
- 图片均有 `alt`，占位框有 `role="img"` 与说明文字。
- `prefers-reduced-motion: reduce` 时关闭渐入、缩放与平滑滚动。
- 滚动渐入采用渐进增强：内容默认可见，JS 失效也不会白屏。
- 图片懒加载 + 固定宽高比，无外部 API 请求，无数据库。
