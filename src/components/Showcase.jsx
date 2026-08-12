import { useEffect, useState } from 'react'
import { showcaseCategories, showcaseItems } from '../data/showcase.js'

const typeLabel = { video: '视频', article: '文章文案', poster: '海报', doc: '策划文档' }

export default function Showcase() {
  const [cat, setCat] = useState('all')
  const [active, setActive] = useState(null)

  const items = cat === 'all' ? showcaseItems : showcaseItems.filter((i) => i.type === cat)
  const cols = items.length >= 10 ? 4 : items.length >= 5 ? 3 : 2
  const titleSegs = [
    { text: '视频', key: 'video' },
    { text: ' · 文案', key: 'article' },
    { text: ' · 海报', key: 'poster' },
    { text: ' · 策划全案', key: cat === 'all' ? 'doc' : cat },
  ]

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [active])

  const count = (k) => (k === 'all' ? showcaseItems.length : showcaseItems.filter((i) => i.type === k).length)

  return (
    <section className="showcase section" id="showcase">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">作品集全览 / SHOWCASE</span>
          <h2 className="section-title">
            {titleSegs.map((seg) => (
              <span key={seg.text} className={cat === seg.key ? 'gradient-text' : ''}>{seg.text}</span>
            ))}
          </h2>
          <p className="section-sub">从短视频、公众号文章到系列海报与策划文档，完整呈现新媒体运营的产出能力</p>
        </div>

        <div className="showcase-tabs reveal">
          {showcaseCategories.map((c) => (
            <button
              key={c.key}
              className={`showcase-tab ${cat === c.key ? 'active' : ''}`}
              onClick={() => setCat(c.key)}
            >
              {c.label}
              <span>{count(c.key)}</span>
            </button>
          ))}
        </div>

        <div className={`showcase-grid cols-${cols}`}>
          {items.map((item, i) => (
            <article className="showcase-card reveal" key={item.id} style={{ '--d': `${(i % 6) * 60}ms` }} onClick={() => setActive(item)}>
              <div className="showcase-cover">
                <img src={`${import.meta.env.BASE_URL}images/showcase/${item.cover}`} alt={item.title} loading="lazy" decoding="async" />
                <span className="showcase-type">{typeLabel[item.type]}</span>
                <div className="showcase-hover">
                  <span>点击查看</span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                </div>
              </div>
              <div className="showcase-body">
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setActive(null)} aria-label="关闭">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
            <div className="lightbox-media">
              <img src={`${import.meta.env.BASE_URL}images/showcase/${active.cover}`} alt={active.title} />
            </div>
            <div className="lightbox-info">
              <span className="showcase-type">{typeLabel[active.type]}</span>
              <h3>{active.title}</h3>
              <p>{active.desc}</p>
              <div className="showcase-tags">{active.tags.map((t) => <span key={t}>#{t}</span>)}</div>
              {active.link ? (
                <a className="btn btn-primary btn-sm" href={active.link} target="_blank" rel="noreferrer">
                  查看原文
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
