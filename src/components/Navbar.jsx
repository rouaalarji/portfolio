import { useState, useEffect } from 'react'

export default function Navbar({ t, lang, onToggle }) {
  const [open, setOpen] = useState(false)       // menu mobile
  const [scrolled, setScrolled] = useState(false) // ombre plus marquée après scroll
  const [active, setActive] = useState('')      // section visible à l'écran

  const items = [['profil', t.n1], ['competences', t.skillsT], ['projets', t.n2], ['parcours', t.n3], ['contact', t.n4]]
  const cv = lang === 'fr' ? '/CV_Roua_Alarji_FR.pdf' : '/CV_Roua_Alarji_EN.pdf' // le CV suit la langue du site

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', f)
    // Surligne le lien de la section qui occupe le milieu de l'écran
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect() }
  }, [])

  return (
    <header className="pnav-wrap">
      <nav className={'pnav' + (scrolled ? ' s' : '')}>
        <a className="pn-brand" href="#top"><span className="pn-mono">RA</span><span className="pn-name">Roua Alarji</span></a>
        <ul className={'pn-links' + (open ? ' open' : '')}>
          {items.map(([id, label]) => (
            <li key={id}><a href={'#' + id} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <div className="pn-right">
          <button className="lang" onClick={onToggle}>{lang === 'fr' ? 'EN' : 'FR'}</button>
          <a className="pn-cv" href={cv} target="_blank" rel="noopener noreferrer">CV</a>
          <button className="pn-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><span /><span /><span /></button>
        </div>
      </nav>
    </header>
  )
}
