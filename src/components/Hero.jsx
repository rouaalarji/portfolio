import { useState } from 'react'
import NetworkCanvas from './NetworkCanvas'

export default function Hero({ t }) {
  const [photoOk, setPhotoOk] = useState(true)
  const d = (s) => ({ animationDelay: s + 's' })
  // Lueur rose qui suit la souris (via variables CSS --mx / --my)
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
    e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
  }
  return (
    <header id="top" className="hero d-flex align-items-center" onMouseMove={glow}>
      <NetworkCanvas />
      <div className="glow" />
      <div className="container position-relative">
        <div className="row align-items-center g-5">
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="eyebrow rise" style={d(0.1)}>Roua Alarji · {t.pos}</div>
            <h1 className="rise" style={d(0.25)}>{t.h1a} <em>{t.h1b}</em> {t.h1c}</h1>
            <p className="lead-txt rise" style={d(0.45)}>{t.lead}</p>
            <div className="d-flex flex-wrap gap-3 rise" style={d(0.6)}>
              <a className="btn btn-ink" href="#projets">{t.b1}</a>
              <a className="btn btn-line" href="/CV_Roua_Alarji_FR.pdf" target="_blank" rel="noopener noreferrer">CV Français</a>
              <a className="btn btn-line" href="/CV_Roua_Alarji_EN.pdf" target="_blank" rel="noopener noreferrer">CV English</a>
            </div>
          </div>
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="stage rise" style={d(0.35)}>
              <div className="portrait">
                <div className="frame">
                  R
                  {photoOk && <img src="/photo.jpg" alt="Portrait de Roua" onError={() => setPhotoOk(false)} />}
                </div>
              </div>
              <div className="status"><span className="pulse" />{t.avail}</div>
              {/* Extrait de code qui apparaît ligne par ligne : modifie le contenu comme tu veux */}
              <div className="code">
                <div className="dots"><span /><span /><span /></div>
                <div className="ln" style={d(1.1)}><span className="k">const</span> roua = {'{'}</div>
                <div className="ln" style={d(1.35)}>{'  role: '}<span className="s">"Software Engineer"</span>,</div>
                <div className="ln" style={d(1.6)}>{'  stack: '}<span className="s">["React", "Node", "ML"]</span>,</div>
                <div className="ln" style={d(1.85)}>{'  pfe: '}<span className="s">"01/2027"</span></div>
                <div className="ln" style={d(2.1)}>{'}'}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="row g-0 mt-5 rise" style={d(0.9)}>
          {[1, 2, 3].map((n) => (
            <div className="col-md-4 fact" key={n}><small>{t['f' + n]}</small><b>{t['f' + n + 'v']}</b></div>
          ))}
        </div>
      </div>
    </header>
  )
}
