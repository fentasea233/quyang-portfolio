import { useReveal, useCountUp } from '../hooks/useReveal.js'
import { profile, stats } from '../data/content.js'

function StatCard({ stat, start, i }) {
  const value = useCountUp(stat.value, { start, duration: 1500, decimals: stat.value % 1 ? 1 : 0 })
  const display = stat.value % 1 ? value.toFixed(1) : Math.round(value).toLocaleString()
  return (
    <div className="stat-card" style={{ '--d': `${i * 70}ms` }}>
      <div className="stat-num">
        {display}
        <span className="stat-suffix">{stat.suffix}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
      <div className="stat-desc">{stat.desc}</div>
    </div>
  )
}

export default function About() {
  const { ref, visible } = useReveal({ threshold: 0.08, rootMargin: '0px 0px -3% 0px' })
  const contact = [
    { k: '电话', v: profile.meta.phone, href: `tel:${profile.meta.phone}` },
    { k: '邮箱', v: profile.meta.email, href: `mailto:${profile.meta.email}` },
    { k: '城市', v: profile.meta.city },
    { k: '教育', v: '江西中医药高等专科学校' },
  ]
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">关于我 / ABOUT</span>
          <h2 className="section-title">
            懂内容，更懂<span className="gradient-text">生意</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-left">
            <div className="portrait-card reveal">
              <div className="portrait-avatar">
                <span className="avatar-initial">屈</span>
                <span className="avatar-glow" />
                <span className="avatar-ring" />
              </div>
              <h3 className="portrait-name">{profile.name} <em>{profile.nameEn}</em></h3>
              <p className="portrait-role">{profile.role} · {profile.meta.years}</p>
              <div className="portrait-tags">
                <span>微博重度患者</span>
                <span>B站重度患者</span>
                <span>AI 工具玩家</span>
              </div>
              <div className="portrait-quote">「少一点我觉得，多一点用户说」</div>
            </div>

            <div className="contact-card reveal" style={{ '--d': '120ms' }}>
              <div className="contact-card-title">联系方式 / CONTACT</div>
              {contact.map((c) => (
                <a key={c.k} className="contact-row" href={c.href} target={c.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <span className="contact-key">{c.k}</span>
                  <span className="contact-val">{c.v}</span>
                  {c.href && (
                    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 11 11 5M6.5 5H11v4.5"/></svg>
                  )}
                </a>
              ))}
              <div className="contact-status">
                <span className="pulse-dot" /> {profile.meta.status}
              </div>
            </div>
          </div>

          <div className="about-right">
            <p className="about-lead reveal">8 年互联网运营经验 · 以用户洞察驱动内容策略 · 以数据反馈校准执行方向</p>
            {profile.intro.map((t, i) => (
              <p key={i} className="about-para reveal" style={{ '--d': `${80 + i * 80}ms` }}>{t}</p>
            ))}
            <div className="about-loop reveal" style={{ '--d': '260ms' }}>
              {['洞察', '内容', '数据', '优化'].map((t, i, arr) => (
                <span key={t} className="loop-item">
                  {t}
                  {i < arr.length - 1 && <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>}
                </span>
              ))}
              <span className="loop-again">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>
              </span>
            </div>
          </div>
        </div>

        <div className={`stats-band ${visible ? 'in' : ''}`} ref={ref}>
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} start={visible} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
