import Aurora from './reactbits/Aurora/Aurora.jsx'
import { profile } from '../data/content.js'

const platforms = ['微信公众号', '视频号', '抖音', '小红书', 'B站', '知乎', '百家号']

const miniStats = [
  { value: '23.1%', label: '平均用户增长率' },
  { value: '20+', label: '场行业展会策划' },
  { value: '1000+', label: '精准客户触达' },
]

function ChartBars() {
  return (
    <svg className="hero-chart" viewBox="0 0 220 80" fill="none" preserveAspectRatio="none">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const h = [18, 26, 22, 34, 30, 44, 38][i]
        return (
          <rect key={i} x={6 + i * 32} y={70 - h} width="20" height={h} rx="6"
            fill={i === 5 ? 'var(--coral)' : 'color-mix(in srgb, var(--blue) 16%, transparent)'} />
        )
      })}
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <Aurora
          colorStops={['#c4b5fd', '#f0abfc', '#fecdd3', '#a5f3fc']}
          amplitude={0.9}
          blend={0.55}
          speed={0.8}
        />
        <div className="hero-bg-tint" />
        <div className="hero-dots" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>

      <div className="container hero-inner">
        <div className="hero-main">
          <div className="hero-badge">
            <span className="pulse-dot" />
            新媒体运营 · 10 年+ 运营经验 · 深圳
          </div>

          <h1 className="hero-title">
            <span className="t-line">让内容，</span>
            <span className="t-line gradient-text">直接驱动增长</span>
          </h1>

          <p className="hero-sub">
            「洞察 → 内容 → 数据 → 优化」闭环工作法 · 从 0 到 1 搭建新媒体体系
            <br />
            累计促成 <b>4 亿+</b> 合同签约，服务并行科技、MiniMax 等上市公司
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-lg">
              查看精选作品
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </a>
            <a href="#contact" className="btn btn-ghost btn-lg">
              与我联系
            </a>
          </div>

          <div className="hero-platforms">
            {platforms.map((p) => (
              <span key={p} className="chip">{p}</span>
            ))}
          </div>

          <div className="hero-mini-stats">
            {miniStats.map((s) => (
              <div className="hero-mini-stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧：内容增长看板（玻璃拟态组合） */}
        <div className="hero-visual" aria-hidden="true">
            <div className="hv-card hv-feed">
            <div className="hv-feed-head">
              <span className="hv-avatar" />
              <div>
                <b>屈阳 · 内容实验室</b>
                <em>刚刚发布了一条视频</em>
              </div>
              <span className="hv-more">•••</span>
            </div>
            <div className="hv-feed-cover">
              <span>让内容，直接驱动增长</span>
              <i>▶</i>
            </div>
            <div className="hv-feed-meta">
              <span>♥ 1.2万</span>
              <span>💬 386</span>
              <span>↗ 转发 92</span>
            </div>
          </div>

          <div className="hv-card hv-chart-card">
            <div className="hv-chart-top">
              <span>曝光增长</span>
              <b className="coral">+180%</b>
            </div>
            <ChartBars />
            <div className="hv-chart-tags">
              <span>近 30 天</span>
              <span>内容 · 数据 · 优化</span>
            </div>
          </div>

          <div className="hv-chip hv-chip-fans">
            <span className="hv-chip-icon">⬆</span>
            <div>
              <b>+2,340</b>
              <em>本周新增粉丝</em>
            </div>
          </div>

          <div className="hv-chip hv-chip-cvr">
            <span className="hv-chip-icon">◎</span>
            <div>
              <b>5.2%</b>
              <em>内容转化率</em>
            </div>
          </div>

          <div className="hv-badge">
            <b>10</b>
            <span>年+<em>运营经验</em></span>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span>滚动探索</span>
        <i />
      </div>

      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div className="marquee-group" key={i}>
              {['洞察', '内容', '数据', '优化', '增长', '破冰', '闭环', '转化', '曝光', '互动'].map((t) => (
                <span key={t}>
                  {t}
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2l2.4 7.6H22l-6.2 4.5 2.4 7.6-6.2-4.6-6.2 4.6 2.4-7.6L2 9.6h7.6z" /></svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
