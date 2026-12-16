import { useState, useEffect } from 'react'

export default function Navbar({ t, lang, onToggle }) {
  const [open, setOpen] = useState(false)         // menu plein écran sur téléphone
  const [scrolled, setScrolled] = useState(false) // fond blanc et filet après le scroll
  const [active, setActive] = useState('')        // section affichée à l'écran

  const items = [['profil', t.n1], ['competences', t.skillsT], ['projets', t.n2], ['parcours', t.n3], ['contact', t.n4]]
  const cv = lang === 'fr' ? '/CV_Roua_Alarji_FR.pdf' : '/CV_Roua_Alarji_EN.pdf' // le CV suit la langue du site

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', f)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect() }
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open]) // bloque le scroll quand le menu est ouvert

  const Lang = () => (
    <div className="nv-lang" role="group" aria-label="Langue">
      <button className={lang === 'fr' ? 'on' : ''} onClick={() => lang !== 'fr' && onToggle()}>FR</button>
      <span>/</span>
      <button className={lang === 'en' ? 'on' : ''} onClick={() => lang !== 'en' && onToggle()}>EN</button>
    </div>
  )

  return (
    <header className={'nv' + (scrolled ? ' s' : '') + (open ? ' o' : '')}>
      <div className="nv-in">
        <a className="nv-brand" href="#top" onClick={() => setOpen(false)}>Roua Alarji<i>.</i></a>
        <nav className="nv-links" aria-label="Navigation">
          {items.map(([id, label]) => <a key={id} href={'#' + id} className={active === id ? 'on' : ''}>{label}</a>)}
        </nav>
        <div className="nv-right">
          <span className="nv-lg"><Lang /></span>
          <a className="nv-cv" href={cv} target="_blank" rel="noopener noreferrer">CV</a>
          <button className="nv-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><span /><span /></button>
        </div>
      </div>
      <div className="nv-m">
        {items.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
        <div className="nv-mb"><Lang /></div>
      </div>
    </header>
  )
}
