import { useState, useEffect, useRef } from 'react'
import Robot from './Robot'

export default function Navbar({ t, lang, onToggle }) {
  const [open, setOpen] = useState(false)         // menu plein écran sur téléphone
  const [scrolled, setScrolled] = useState(false) // barre plus compacte avec ombre après le scroll
  const [active, setActive] = useState('')        // section affichée à l'écran
  const [hi, setHi] = useState(null)              // robot affiché : { k, x, top, msg }
  const [ind, setInd] = useState({ l: 0, w: 0 })  // position du trait animé sous le lien actif
  const timer = useRef(null)
  const linksRef = useRef(null)
  const hdr = useRef(null)

  const items = [['profil', t.n1], ['competences', t.skillsT], ['projets', t.n2], ['parcours', t.n3], ['contact', t.n4]]
  const cv = lang === 'fr' ? '/CV_Roua_Alarji_FR.pdf' : '/CV_Roua_Alarji_EN.pdf' // le CV suit la langue du site

  // Le robot apparaît sous l'élément cliqué, juste en dessous de la barre, puis disparaît seul
  const say = (key, el) => {
    const r = el && el.getBoundingClientRect()
    const x = window.innerWidth < 900 || !r ? window.innerWidth / 2 : r.left + r.width / 2
    const top = hdr.current ? hdr.current.getBoundingClientRect().bottom + 8 : 90
    clearTimeout(timer.current)
    setHi({ k: Date.now(), x, top, msg: t.bot[key] })
    timer.current = setTimeout(() => setHi(null), 2900)
  }

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', f)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect(); clearTimeout(timer.current) }
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open]) // bloque le scroll quand le menu est ouvert

  // Place le trait animé sous le lien actif
  useEffect(() => {
    const place = () => {
      const el = linksRef.current && linksRef.current.querySelector('a.on')
      setInd(el ? { l: el.offsetLeft + 16, w: el.offsetWidth - 32 } : { l: 0, w: 0 })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active, lang])

  // Sélecteur de langue en capsule
  const Lang = () => (
    <div className="nv-lang" role="group" aria-label="Langue">
      <button className={lang === 'fr' ? 'on' : ''} onClick={() => lang !== 'fr' && onToggle()}>FR</button>
      <button className={lang === 'en' ? 'on' : ''} onClick={() => lang !== 'en' && onToggle()}>EN</button>
    </div>
  )

  return (
    <header className={'nv' + (scrolled ? ' s' : '') + (open ? ' o' : '')} ref={hdr}>
      <div className="nv-in">
        <a className="nv-brand" href="#top" onClick={(e) => { setOpen(false); say('top', e.currentTarget) }}>
          <span className="nv-logo">R<i>A</i></span>
          <span className="nv-tx"><span className="nv-n">Roua Alarji</span><small>{t.navRole}</small></span>
        </a>

        <nav className="nv-links" ref={linksRef} aria-label="Navigation">
          {items.map(([id, label]) => (
            <a key={id} href={'#' + id} className={active === id ? 'on' : ''} onClick={(e) => say(id, e.currentTarget)}>{label}</a>
          ))}
          <span className="nv-ind" style={{ transform: `translateX(${ind.l}px)`, width: ind.w, opacity: ind.w ? 1 : 0 }} />
        </nav>

        <div className="nv-right">
          <span className="nv-av"><span className="pulse" />{t.avail}</span>
          <span className="nv-lg"><Lang /></span>
          <a className="nv-cv" href={cv} target="_blank" rel="noopener noreferrer">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5" /></svg>
            CV
          </a>
          <button className="nv-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><span /><span /></button>
        </div>
      </div>

      {/* Menu plein écran (téléphone) */}
      <div className="nv-m">
        {items.map(([id, label]) => (
          <a key={id} href={'#' + id} onClick={(e) => { setOpen(false); say(id, e.currentTarget) }}>{label}</a>
        ))}
        <div className="nv-mb"><Lang /></div>
      </div>

      {/* Robot : bulle de message au-dessus, robot qui salue en dessous */}
      {hi && (
        <div className="bot" key={hi.k} style={{ top: hi.top, left: Math.min(Math.max(hi.x - 110, 8), window.innerWidth - 228) }}>
          <div className="bot-b">{hi.msg}</div>
          <Robot />
        </div>
      )}
    </header>
  )
}
