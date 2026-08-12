// 作品集全览：视频 / 文章文案 / 海报 / 策划文档
// 素材来自《作品集qy-新媒体运营.pdf》
// link：真实链接占位，填入后卡片会显示「查看原文」按钮；留空则点卡片放大预览

export const showcaseCategories = [
  { key: 'all', label: '全部' },
  { key: 'video', label: '视频' },
  { key: 'article', label: '文章文案' },
  { key: 'poster', label: '海报' },
  { key: 'doc', label: '策划文档' },
]

export const showcaseItems = [
  // ---------- 四通控股 · 视频号（最近工作优先） ----------
  {
    id: 't1', type: 'video', cover: 'video-4tong-rtx5090.jpg',
    title: '「全球首发」RTX5090 浸没式智算解决方案',
    tags: ['B2B算力', '产品视频', '联合发布'],
    desc: '四通 × 云酷智能 × 英特尔 联合全球首发：面向 NVIDIA RTX5090 的浸没式液冷智算解决方案，用视频把硬核方案讲得直观可信。',
    link: '',
  },
  {
    id: 't2', type: 'video', cover: 'video-4tong-g5208.jpg',
    title: 'SuperSvr G5208 PCIE5 · 新一代智算引擎',
    tags: ['服务器', '产品视频', '算力'],
    desc: '新一代智算引擎 SuperSvr G5208 产品视频，可视化呈现产品形态与核心卖点，为「内容破冰」触达企业决策层提供弹药。',
    link: '',
  },
  {
    id: 't3', type: 'video', cover: 'video-4tong-aio.jpg',
    title: 'STONETEK G5208 AIO 系列 · 产品演示',
    tags: ['AIO一体机', '产品视频'],
    desc: 'G5208 AIO 系列产品演示视频，快速讲清产品定位与场景，帮助大客户快速理解方案价值。',
    link: '',
  },

  // ---------- 四通控股 · 公众号文章 ----------
  {
    id: 't4', type: 'article', cover: 'article-4tong-1.jpg',
    title: '一图尽览 2025 年度出征记：足迹向前，纵深常新！',
    tags: ['年度盘点', '长图', 'B2B内容'],
    desc: '把 2025 年市场「出征」足迹做成一张长图，让智算触手可得，用视觉化内容呈现公司年度进展。',
    link: 'https://mp.weixin.qq.com/s/uzZLNgSWdL64sEgSOkBbww',
  },
  {
    id: 't5', type: 'article', cover: 'article-4tong-2.jpg',
    title: '科普解密 | RTX5090 掉卡掉功耗之谜',
    tags: ['科普', '技术内容', '热点'],
    desc: '借 RTX5090 热点做技术科普，用科学解释现象，在混沌中寻得真知——以专业内容建立行业信任。',
    link: 'https://mp.weixin.qq.com/s/jf8S-__Vyd7BOM0VEVGQ4w',
  },
  {
    id: 't6', type: 'article', cover: 'article-4tong-3.jpg',
    title: '值得信赖的四通 | 工厂篇',
    tags: ['品牌内容', '工厂', '信任背书'],
    desc: '走进四通制造工厂，用纪实内容建立「四通制造，值得信赖」的品牌信任，支撑大客户决策。',
    link: 'https://mp.weixin.qq.com/s/6dOG3AM4tENB50OaBzEZ2Q',
  },

  // ---------- 视频 ----------
  {
    id: 'v1', type: 'video', cover: 'video-aiya.jpg',
    title: '全国爱牙日 · 节日热点短视频',
    tags: ['节日营销', '医生IP', '口播'],
    desc: '结合 9.20 全国爱牙日节点，策划医生出镜口播短视频，把健康科普与品牌曝光结合，蹭热点、立专业人设。',
    link: '',
  },
  {
    id: 'v2', type: 'video', cover: 'video-wyisheng.jpg',
    title: '吴医生聊「矫正」 · 系列科普',
    tags: ['科普', '剧情', '口播'],
    desc: '以医生个人 IP「吴医生」为核心的内容系列，用口语化科普讲透正畸知识，降低理解门槛、增强信任。',
    link: '',
  },
  {
    id: 'v3', type: 'video', cover: 'video-jiaozheng.jpg',
    title: '金属托槽 VS 陶瓷托槽 · 对比科普',
    tags: ['对比', '决策科普'],
    desc: '针对用户决策痛点做「金属 vs 陶瓷」对比内容，帮用户更快做选择，同时体现专业深度。',
    link: '',
  },
  {
    id: 'v4', type: 'video', cover: 'video-tianbaodi.jpg',
    title: '比牙齿不齐更可怕的「天包地」',
    tags: ['冷知识', '钩子标题'],
    desc: '用强钩子标题 + 医生口播，把严肃口腔问题包装成高完播的短视频内容。',
    link: '',
  },
  {
    id: 'v5', type: 'video', cover: 'video-dazhuanjia.jpg',
    title: '瑞尔大医生 · 专家访谈 IP',
    tags: ['专家IP', '访谈', '矩阵'],
    desc: '为瑞尔齿科多位大咖医生打造专家访谈 IP，形成「医生背书」的内容矩阵，强化区域品牌专业形象。',
    link: '',
  },
  {
    id: 'v6', type: 'video', cover: 'video-shipinhao.jpg',
    title: '倍康美 · 视频号矩阵运营',
    tags: ['视频号', '账号矩阵', '私域'],
    desc: '从 0 搭建企业视频号矩阵，策略性发布 + 互动运营，月均引流量提升 20%，沉淀私域内容资产。',
    link: '',
  },

  // ---------- 文章文案 ----------
  {
    id: 'a1', type: 'article', cover: 'article-funvjie.jpg',
    title: '「她力量」 · 妇女节新闻资讯软文',
    tags: ['新闻稿', '借势', '通稿'],
    desc: '结合妇女节节点输出品牌新闻资讯类软文，借势传播品牌温度，多渠道发布形成曝光。',
    link: '',
  },
  {
    id: 'a2', type: 'article', cover: 'article-redian.jpg',
    title: '热点营销 · 节日借势文案',
    tags: ['热点营销', '海报文案'],
    desc: '围绕营销节点策划热点内容，文案 + 海报一体输出，抓住用户情绪做转化。',
    link: '',
  },
  {
    id: 'a3', type: 'article', cover: 'article-huodong.jpg',
    title: '活动营销 · 线下沙龙邀约文',
    tags: ['活动营销', '邀约', '落地'],
    desc: '为线下正畸沙龙策划活动营销内容，从预热到邀约到复盘形成完整传播链路。',
    link: '',
  },
  {
    id: 'a4', type: 'article', cover: 'article-kepu.jpg',
    title: '科普知识类 · 口腔科普长文',
    tags: ['科普', '公众号', '长文'],
    desc: '用通俗易懂的图文长文做口腔科普，兼顾专业度与可读性，沉淀公众号内容资产。',
    link: '',
  },

  // ---------- 海报 ----------
  {
    id: 'p1', type: 'poster', cover: 'poster-shuang11.jpg',
    title: '双十一 · 正畸种植钜惠',
    tags: ['电商', '大促', '落地页海报'],
    desc: '双十一大促节点海报，主视觉 + 利益点 + 行动号召一体，直接服务到店转化。',
    link: '',
  },
  {
    id: 'p2', type: 'poster', cover: 'poster-zhengji.jpg',
    title: '暑期正畸季 · 大放价',
    tags: ['暑期档', '价格锚点'],
    desc: '暑期正畸季主视觉海报，用大额立减制造价格冲击力，突出品牌高端质感。',
    link: '',
  },
  {
    id: 'p3', type: 'poster', cover: 'poster-shalong.jpg',
    title: '正畸沙龙会 · 立减 8000',
    tags: ['线下活动', '沙龙'],
    desc: '线下沙龙活动海报，清晰传达时间地点与利益点，配合社群传播拉新到店。',
    link: '',
  },
  {
    id: 'p4', type: 'poster', cover: 'poster-hunian.jpg',
    title: '虎年 · 洗牙价目表海报',
    tags: ['节日', '价目表', '到店转化'],
    desc: '虎年春节主题价目海报，把门店价格表做成可传播的节日物料，直接拉动到店。',
    link: '',
  },
  {
    id: 'p5', type: 'poster', cover: 'poster-film1.jpg',
    title: '「电影院的恋人」 · 电影主题系列',
    tags: ['系列海报', '创意', '品牌故事'],
    desc: '以电影为灵感的系列创意海报，用故事感包装品牌，提升传播质感。',
    link: '',
  },
  {
    id: 'p6', type: 'poster', cover: 'poster-tmall1.jpg',
    title: '天猫大战 · 电商节系列海报',
    tags: ['电商', '系列', '大促'],
    desc: '电商大促节点系列海报，统一视觉语言 + 强利益点，支撑线上活动传播。',
    link: '',
  },

  // ---------- 策划文档 ----------
  {
    id: 'd1', type: 'doc', cover: 'doc-ipanalysis.jpg',
    title: '短视频 IP 孵化 · 用户与内容分析',
    tags: ['用户洞察', '数据分析', 'IP策略'],
    desc: '基于行业数据做用户画像与内容偏好分析，为短视频 IP 孵化定方向：给谁看、讲什么、怎么讲。',
    link: '',
  },
  {
    id: 'd2', type: 'doc', cover: 'doc-video-plan.jpg',
    title: '视频立项 · 策划执行表',
    tags: ['立项', '排期', 'SOP'],
    desc: '从目标受众、文案、形式到执行排期、预算、负责人的完整视频立项表，把想法落成可执行方案。',
    link: '',
  },
  {
    id: 'd3', type: 'doc', cover: 'doc-live-plan.jpg',
    title: '直播立项 · 内容与节奏规划',
    tags: ['直播', '脚本', '排期'],
    desc: '直播整场立项文档：主题、流程、口播脚本、节奏与分工，保障直播稳定交付。',
    link: '',
  },
  {
    id: 'd4', type: 'doc', cover: 'doc-brand-plan.jpg',
    title: '季度品牌推广策划案',
    tags: ['品牌策划', '全案', '节奏排期'],
    desc: '季度品牌整合推广全案：媒体规划、宣传排期、内容矩阵与落地物料，自上而下的一张作战图。',
    link: '',
  },
]
