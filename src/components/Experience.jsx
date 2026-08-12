import { experiences } from '../data/content.js'

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">个人经历 / EXPERIENCE</span>
          <h2 className="section-title">
            从 0 到 1，把内容做成<span className="gradient-text">增长引擎</span>
          </h2>
          <p className="section-sub">10 年工作经历 · 深耕新媒体运营与整合营销，横跨 B2B 科技、医疗健康、零售连锁与在线教育</p>
        </div>

        <div className="timeline">
          <div className="timeline-line" />
          {experiences.map((e, i) => (
            <article className="exp-card reveal" key={e.company} style={{ '--d': `${i * 90}ms` }}>
              <div className="exp-dot">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              </div>
              <div className="exp-body">
                <div className="exp-top">
                  <div className="exp-period">{e.period}</div>
                  <div className="exp-tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
                <h3 className="exp-company">{e.company} <span className="exp-role">· {e.role}</span></h3>
                <ul className="exp-list">
                  {e.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
