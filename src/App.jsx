import { useEffect, useRef, useState } from 'react'
import { useRevealAll } from './hooks/useReveal.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Showcase from './components/Showcase.jsx'
import Strengths from './components/Strengths.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const barRef = useRef(null)
  const scrolledRef = useRef(false)
  useRevealAll()

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      // 进度条：直接写 DOM，避免每帧触发 React 渲染
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(y / max, 1) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
      // 导航栏：只在越过阈值时更新状态
      const isScrolled = y > 40
      if (isScrolled !== scrolledRef.current) {
        scrolledRef.current = isScrolled
        setScrolled(isScrolled)
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="site">
      <div className="scroll-progress" ref={barRef} />
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Showcase />
        <Strengths />
      </main>
      <Contact />
    </div>
  )
}
