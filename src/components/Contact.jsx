import { profile } from '../data/content.js'

const channels = [
  {
    k: '电话',
    v: profile.meta.phone,
    href: `tel:${profile.meta.phone}`,
    icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.7 2z"/></svg>,
  },
  {
    k: '邮箱',
    v: profile.meta.email,
    href: `mailto:${profile.meta.email}`,
    icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 6 10-6"/></svg>,
  },
  {
    k: '城市',
    v: '深圳 · 可接受跨城远程',
    icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  },
]

export default function Contact() {
  return (
    <footer className="contact section" id="contact">
      <div className="contact-bg">
        <div className="contact-glow cg-1" />
        <div className="contact-glow cg-2" />
        <div className="contact-glow cg-3" />
        <div className="contact-grid-lines" />
      </div>

      <div className="container contact-inner">
        <div className="contact-kicker reveal">联系我 / LET'S TALK</div>
        <h2 className="contact-title reveal">
          一起，把内容
          <br />
          变成<span className="gradient-text">增长</span>
        </h2>
        <p className="contact-sub reveal">
          正在寻找新媒体运营 / 内容增长方向的长期机会
          <br />
          无论是 0-1 冷启动、B2B 获客，还是内容体系升级，都欢迎聊聊
        </p>

        <div className="contact-channels reveal">
          {channels.map((c) => (
            <a key={c.k} className="contact-channel" href={c.href}>
              <span className="cc-icon">{c.icon}</span>
              <span className="cc-label">{c.k}</span>
              <span className="cc-value">{c.v}</span>
            </a>
          ))}
        </div>

        <div className="contact-cta reveal">
          <a className="btn btn-primary btn-xl" href={`mailto:${profile.meta.email}?subject=新媒体运营合作邀请`}>
            发邮件给我
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </a>
          <a className="btn btn-ghost-light btn-xl" href={`tel:${profile.meta.phone}`}>
            直接打电话
          </a>
        </div>
      </div>

      <div className="contact-footer">
        <div className="container contact-footer-inner">
          <span>© 2026 {profile.name} · 新媒体运营作品集</span>
          <span className="contact-motto">少一点「我觉得」，多一点「用户说」</span>
          <a className="back-top" href="#home">
            回到顶部
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M4 7l4-4 4 4"/></svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
