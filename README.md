# 屈阳 · 新媒体运营作品集

基于 React + Vite 的个人作品集网站（PC 优先，版心 1700px）。

## 快速开始

```bash
npm install     # 或 pnpm install
npm run dev     # 启动开发服务器 http://localhost:5173
npm run build   # 生产构建
npm run preview # 预览构建产物
```

> 本机没有系统 npm 时，可使用 Codex 运行时自带的 pnpm：
> `/Users/b612/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/fallback/pnpm install` 后
> 用 `node node_modules/vite/bin/vite.js` 启动。

## 页面结构（自上而下）

| 区块 | 说明 |
| --- | --- |
| `#home` Hero | 全屏视频背景 + 大标题 + 导航栏 + 联系按钮 + 关键词跑马灯 |
| `#about` 个人经历 | 个人介绍卡片、联系方式卡片、6 项项目数据（滚动数字动画） |
| `#experience` 经历 | 时间线：四段核心工作经历与亮点 |
| `#projects` 精选项目 | 4 张大卡片，每张含 CSS 绘制的封面「作品图」+ 标题/描述/指标/标签 |
| `#strengths` 个人优势 | 6 张能力卡片 |
| `#contact` 联系方式 | 整屏深色收尾页 + 联系方式卡片 + 页脚 |

## 目录

```
src/
  components/       各区块组件（Navbar/Hero/About/Experience/Projects/Strengths/Contact/ProjectCover）
  hooks/useReveal.js  滚动进入视口动画 + 数字滚动
  data/content.js     简历内容数据（改这里即可更新文案）
  index.css          全局样式（设计变量、配色、布局）
public/
  video/hero-bg.mp4     首屏背景视频（Mixkit 免费授权，无需署名）
  images/hero-poster.jpg 视频封面图
```

## 后续替换素材

- **视频背景**：把新视频放到 `public/video/` 并更新 `src/components/Hero.jsx` 中的 `src`，同时更新 poster。
- **作品图片**：把真实项目截图/封面放到 `public/images/`，替换 `src/components/ProjectCover.jsx` 的封面逻辑（或直接在 `.project-cover` 内放 `<img>`）。
- **配色**：改 `src/index.css` 顶部的 `:root` 设计变量即可全局换色。

## 说明

- 简历数据来源于《屈阳-新媒体运营-1.pdf》，联系人信息（电话/邮箱）已在 `src/data/content.js` 集中维护。
- 背景视频来自 [Mixkit](https://mixkit.co) 免费库（42283 · Promotion for social networks with a smiling girl），可免费商用、无需署名。

## 2026-08 更新（v2）

- **项目封面升级**：4 张卡片封面从 CSS 占位图替换为「真实作品图 + 统一深海军蓝手机样机」合成封面（素材取自《作品集qy-新媒体运营.pdf》）：
  - `cover-parallel.png` 公众号软文案例（B2B 内容破冰）
  - `cover-regene.png` 视频号/抖音运营主页（倍康美数字口腔）
  - `cover-dental.png` 正畸季活动海报（ARRAIL 瑞尔）
  - `cover-sem.png` 短视频内容（全国爱牙日 · 奥世美）
  - 原图：`public/images/projects/*.png`，生成脚本：`/tmp/gen_covers8.py`（可按需重跑）
- **整体优化**：顶部滚动进度条、锚点滚动偏移、经历/作品/数据说明正文字号与行高提升（改善可读性）。

## 2026-08 更新（v3）

- **头图升级**：背景视频从「人物举社交平台牌」实拍素材更换为高级感抽象科技视频（深蓝数据/网络线条动态，Mixkit 免费授权，17MB）；头图整体改为**深海军蓝 + 白色大标题**的高级暗调，与底部深色联系页形成首尾呼应。
- **项目封面换成贴合描述的意向图**（全幅摄影图 + 项目色滤镜，均为免费可商用授权）：
  - `cover-parallel.png` 服务器机房特写（并行科技 · B2B 算力/大客户）
  - `cover-regene.png` 医疗实验室分析仪（中科睿极 · 医疗科技）
  - `cover-dental.png` 数字化诊疗场景（瑞尔齿科 · 齿科连锁）
  - `cover-sem.png` 数据看板（慧动创想 · SEM/增长分析）
  - 图片来源：Pexels / Unsplash 免费授权（无需署名）
- **细节修正**：项目 01 指标文案「单笔合同金额」→「单笔签约金额」；跑马灯文字提亮。

> 说明：封面为「意向图」，如后续拿到对应项目的真实截图/长图/海报，同名替换 `public/images/projects/` 下文件即可。

## 2026-08 更新（v4 · 明亮头图回归 + reactbits 动效）

- **头图回到明亮系**：移除深色重压感，改为「淡蓝紫极光动效背景 + 白色玻璃拟态」。
- **背景动效来自 [reactbits.dev](https://reactbits.dev)**：引入官方 **Aurora** 组件（WebGL 流动极光，`src/components/reactbits/Aurora/`，依赖 `ogl`），明亮、高级、不土。
- **头图排版升级**（参考 Awwwards/高级落地页）：左文案（徽章/大标题/副标题/双 CTA/平台标签/三条核心数据）＋ 右「内容增长看板」玻璃拟态组合（发布卡片 + 曝光增长图表卡 + 悬浮指标 + 10年经验徽章），纯 CSS/SVG 实现、可替换。
- 数据去重：4亿+ 只在正文出现一次；右侧看板徽章改为「10 年+ 运营经验」。

## 2026-08 更新（v5 · 全新配色：高级 + 抓眼球）

- **暖米白底 + 电光紫 → 品红 → 珊瑚** 主渐变，告别常见冷蓝 SaaS 风，更贴合新媒体/内容人设，视觉焦点更强。
- 设计变量集中在 `src/index.css` `:root`（`--blue / --cyan / --violet / --grad-main / --bg` 等），改一处全站联动。
- 头图数据卡改为新媒体指标（23.1% 用户增长 / 20+ 展会 / 1000+ 触达），年限统一为「10 年+」。
- 4 张项目封面滤镜同步换新（紫/品红/珊瑚/青），`/tmp/gen_photo_covers.py` 可重跑。

## 2026-08 更新（v6 · 新增「作品集全览」展示模块）

- 新增 `#showcase` 区块（导航「作品集」直达），展示作品集里的**视频 / 文章文案 / 海报 / 策划文档**四类共 20 件作品：
  - 视频 6：全国爱牙日、吴医生系列、专家访谈 IP、视频号矩阵等
  - 文章文案 4：新闻资讯软文、热点/活动营销、科普长文
  - 海报 6：双十一/暑期/沙龙/虎年/电影主题/电商系列
  - 策划文档 4：IP 孵化分析、视频立项、直播立项、季度品牌全案
- 交互：顶部分类 Tab 筛选（带数量）＋ 卡片悬停放大 ＋ 点击弹出**灯箱大图预览**（Esc/遮罩/关闭按钮）
- 素材来自《作品集qy-新媒体运营.pdf》，已去除手机状态栏；图片在 `public/images/showcase/`
- 数据在 `src/data/showcase.js`：给某件作品补上真实链接（如公众号文章/视频号/抖音链接）后，灯箱会自动出现「查看原文」按钮

## 2026-08 更新（v7 · 新增四通控股作品 + 主渐变确认）

- **配色确认**：主渐变 = 电光紫 → 品红 → 珊瑚（`#5B4BFF → #C14DFF → #FF4D6D`），已应用在标题渐变、按钮、Logo、滚动进度条、滚动数字等处（`:root` 的 `--grad-main` 统一控制）。
- **新增四通控股（STONETEK）视频 3 条**（微信视频号截图）：RTX5090 浸没式智算解决方案全球首发、SuperSvr G5208 PCIE5 智算引擎、G5208 AIO 系列产品演示。
- **新增四通控股公众号文章 3 篇**（含真实链接，灯箱可直接「查看原文」）：
  - 一图尽览2025年度出征记 / RTX5090掉卡掉功耗之谜 / 值得信赖的四通·工厂篇
- 按「最近工作优先」排序：四通控股（2024-2026）作品置于作品集全览最前。
- 作品集全览现有 26 件作品（视频 9 / 文章 7 / 海报 6 / 策划文档 4）。

## 2026-08 更新（v8 · 配色收敛 :root 单点控制 + 瀑布流作品墙）

- **配色全部收敛到 `src/index.css` 顶部 `:root`**：`--bg` 暖米白 #FAF6F2、`--blue` 电光紫 #5B4BFF、`--violet` 品红 #C14DFF、`--coral` 珊瑚 #FF4D6D、`--cyan` 亮青 #22D3EE；主渐变、按钮、Logo、进度条、滚动数字等全部引用变量，**改 :root 一处即全站换色**（硬编码 rgba 已统一转为 `color-mix(in srgb, var(--xxx), transparent)`）。
- **动效完整保留**：Aurora 极光背景、看板悬浮卡片、跑马灯、滚动揭示、数字滚动均正常。
- **作品集改为瀑布流自然比例展示**：海报/视频/文章按图片原始比例完整显示（不再裁剪），并按数量自适应列数（≥10 四列 / 5-9 三列 / ≤4 两列），海报分类 6 张 3 列紧凑集中、不空旷；标题高亮跟随当前分类。

## 2026-08 更新（v9 · 性能优化）

- **图片**：4 张项目封面 PNG → WebP（3.9MB → 0.14MB，无可见画质损失）；26 张展示图二次压缩（2.77MB → 2.14MB）；全部 `loading="lazy" + decoding="async"`，首屏 0 张图片加载。
- **WebGL 背景（Aurora）**：像素比上限 1.5×（高分屏不再全分辨率渲染）；离开视口或切后台自动暂停渲染；颜色数组缓存避免每帧分配。
- **滚动监听**：rAF 节流；进度条直写 DOM（不再每帧触发 React 重渲染）；导航栏状态仅在越过阈值时更新。
- **GSAP**：未使用（动效为 CSS + 原生实现），无相关依赖与开销。
- **生产首屏**：传输 ~82KB（JS 74KB gz + CSS 8KB gz），LCP ≈ 0.9s。
