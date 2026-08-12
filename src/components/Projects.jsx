import { projects } from '../data/content.js'
import ProjectCover from './ProjectCover.jsx'

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">精选项目 / FEATURED</span>
          <h2 className="section-title">
            用结果说话的<span className="gradient-text">实战作品</span>
          </h2>
          <p className="section-sub">从 B2B 大客户获客到品牌增长、区域连锁与效果投放，每个项目都以数据收尾</p>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <article className="project-card reveal" key={p.id} style={{ '--d': `${i * 100}ms` }}>
              <div className="project-cover">
                <ProjectCover project={p} />
                <span className="project-index">{p.index}</span>
                <div className="project-cover-shade" />
                <div className="project-cover-meta">
                  <span className="project-category">{p.category}</span>
                  <span className="project-result">{p.result}</span>
                </div>
              </div>
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-metrics">
                  {p.metrics.map((m) => (
                    <div className="pm" key={m.label}>
                      <b>{m.value}</b>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
                <div className="project-tags">
                  {p.tags.map((t) => <span key={t}>#{t}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
