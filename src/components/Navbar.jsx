import { useState, useEffect } from 'react'

export default function Navbar({ t, lang, onToggle }) {
  const [open, setOpen] = useState(false)      // menu mobile ouvert ou fermé
  const [scrolled, setScrolled] = useState(false) // trait fin sous la barre après scroll
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])

  const ids = ['profil', 'projets', 'parcours', 'contact'] // sections ajoutées aux jours 2 et 3
  return (
    <nav className={'navbar navbar-expand-md fixed-top nav-top' + (scrolled ? ' s' : '')}>
      <div className="container">
        <a className="navbar-brand brand" href="#top">Roua<i>.</i></a>
        <button className="navbar-toggler border-0 shadow-none" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className="navbar-toggler-icon" />
        </button>
        <div className={'collapse navbar-collapse' + (open ? ' show' : '')}>
          <ul className="navbar-nav ms-auto align-items-md-center gap-md-4">
            {ids.map((id, i) => (
              <li className="nav-item" key={id}>
                <a className="nav-link navl" href={'#' + id} onClick={() => setOpen(false)}>{t['n' + (i + 1)]}</a>
              </li>
            ))}
            <li className="nav-item"><button className="lang" onClick={onToggle}>{lang === 'fr' ? 'EN' : 'FR'}</button></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
