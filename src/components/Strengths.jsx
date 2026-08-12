import { strengths } from '../data/content.js'

const icons = {
  insight: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /><path d="M8 11l2 2 4-4" />
    </svg>
  ),
  loop: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 2l4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="M7 22l-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
  ),
  b2b: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 9h1m4 0h1M9 13h1m4 0h1M9 17h1m4 0h1" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.8 4.6L18.5 9.4l-4.7 1.8L12 16l-1.8-4.8L5.5 9.4l4.7-1.8z" /><path d="M19 15l.9 2.2 2.1.8-2.1.9L19 21l-.9-2.1-2.1-.9 2.1-.8z" /><path d="M5 15l.9 2.2 2.1.8-2.1.9L5 21l-.9-2.1-2.1-.9 2.1-.8z" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="13" height="14" rx="2.5" /><path d="m15 10 7-3v10l-7-3" />
    </svg>
  ),
  event: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11l9-8 9 8" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" />
    </svg>
  ),
}

export default function Strengths() {
  return (
    <section className="strengths section" id="strengths">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">个人优势 / STRENGTHS</span>
          <h2 className="section-title">
            六项能力，一套<span className="gradient-text">增长方法论</span>
          </h2>
          <p className="section-sub">从用户洞察到内容生产，从投放到转化，覆盖新媒体运营的完整链路</p>
        </div>

        <div className="strengths-grid">
          {strengths.map((s, i) => (
            <article className="strength-card reveal" key={s.title} style={{ '--d': `${i * 70}ms` }}>
              <div className="strength-icon">{icons[s.icon]}</div>
              <div className="strength-num">0{i + 1}</div>
              <h3 className="strength-title">{s.title}</h3>
              <p className="strength-desc">{s.desc}</p>
              <span className="strength-tag">{s.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
