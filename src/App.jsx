import { useState, useEffect } from 'react'
import { T } from './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Contact from './components/Contact'

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'fr' } catch { return 'fr' }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])

  // Apparition au scroll : tout élément avec la classe "reveal" s'affiche quand il entre à l'écran
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  // Barre de progression de lecture en haut de page
  const [prog, setProg] = useState(0)
  useEffect(() => {
    const f = () => setProg(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight))
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])

  const t = T[lang]
  return (
    <>
      <div className="prog" style={{ transform: `scaleX(${prog})` }} />
      <Navbar t={t} lang={lang} onToggle={() => setLang(lang === 'fr' ? 'en' : 'fr')} />
      <Hero t={t} />
      <About t={t} />
      <Skills t={t} />
      <Projects t={t} />
      <Journey t={t} />
      <Contact t={t} />
      <footer className="foot"><div className="container d-flex flex-wrap justify-content-between gap-2">
        <span>© 2026 Roua Alarji</span>
        <span className="d-flex flex-wrap gap-3">
          <a href="mailto:roua.alarji@isimg.tn">roua.alarji@isimg.tn</a>
          <a href="https://linkedin.com/in/roua-arji-b660b72a6" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/rouaalarji" target="_blank" rel="noopener noreferrer">GitHub</a>
        </span>
      </div></footer>
    </>
  )
}
