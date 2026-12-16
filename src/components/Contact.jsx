import { useState, useEffect } from 'react'

const EMAIL = 'roua.alarji@isimg.tn'
const CVS = [['fr', 'CV_Roua_Alarji_FR.pdf'], ['en', 'CV_Roua_Alarji_EN.pdf']] // fichiers dans public/

// Icônes SVG simples (aucune librairie à installer)
const Ic = ({ children }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
const Mail = () => <Ic><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Ic>
const Eye = () => <Ic><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Ic>
const Dl = () => <Ic><path d="M12 4v10" /><path d="M8 11l4 4 4-4" /><path d="M5 19h14" /></Ic>

export default function Contact({ t }) {
  const [copied, setCopied] = useState(false)
  const [preview, setPreview] = useState(null) // CV affiché dans la fenêtre d'aperçu
  const [f, setF] = useState({ name: '', email: '', msg: '' })

  useEffect(() => { // Échap ferme l'aperçu
    const k = (e) => e.key === 'Escape' && setPreview(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {}
  }
  // Ordinateur : aperçu dans le site. Téléphone : nouvel onglet (les PDF s'affichent mal dans une fenêtre).
  const view = (file) => (window.innerWidth < 768 ? window.open('/' + file, '_blank', 'noopener') : setPreview(file))

  // Le formulaire prépare un e-mail (mailto) : aucun serveur nécessaire
  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(t.fSubj + f.name)
    const body = encodeURIComponent(`${f.msg}\n\n— ${f.name} (${f.email})`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  return (
    <section id="contact" className="sec">
      <div className="container">
        <div className="cpanel reveal">
          <span className="cglow g1" /><span className="cglow g2" />
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <span className="eyebrow">{t.ctT}</span>
              <h2>{t.ch1} <em>{t.ch2}</em></h2>
              <p className="cp">{t.ctP}</p>
              <div className="avail"><span className="pulse" />{t.avail}</div>

              <div className="citem">
                <span className="cic"><Mail /></span>
                <a className="ctx" href={'mailto:' + EMAIL}><small>E-mail</small>{EMAIL}</a>
                <button className="cpy" onClick={copy}>{copied ? t.copied : t.copy}</button>
              </div>
              <a className="citem" href="https://linkedin.com/in/roua-arji-b660b72a6" target="_blank" rel="noopener noreferrer">
                <span className="cic ct">in</span><span className="ctx"><small>LinkedIn</small>/in/roua-arji</span><span className="carr">↗</span>
              </a>
              <a className="citem" href="https://github.com/rouaalarji" target="_blank" rel="noopener noreferrer">
                <span className="cic ct">{'</>'}</span><span className="ctx"><small>GitHub</small>github.com/rouaalarji</span><span className="carr">↗</span>
              </a>

              <div className="cvgrid">
                {CVS.map(([k, file]) => (
                  <div className="cvr" key={k}>
                    <div><b>{t.cvH}</b><small>{t['cv' + k]}</small></div>
                    <div className="cvb">
                      <button onClick={() => view(file)} aria-label={t.view}><Eye />{t.view}</button>
                      <a href={'/' + file} download={file} aria-label={t.dl}><Dl />{t.dl}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <form className="fcard" onSubmit={send}>
                <div className="fhead"><span className="fdots"><i /><i /><i /></span><code>POST /contact</code></div>
                <h3>{t.fT}</h3>
                <label>{t.fN}<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
                <label>{t.fE}<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
                <label>{t.fM}<textarea required rows="5" value={f.msg} onChange={set('msg')} /></label>
                <button className="fsend" type="submit">{t.fS} →</button>
                <p className="fnote">{t.fNote}</p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {preview && (
        <div className="pdfm" onClick={() => setPreview(null)}>
          <div className="pdfi" onClick={(e) => e.stopPropagation()}>
            <div className="pdfbar">
              <b>{preview}</b>
              <span>
                <a href={'/' + preview} download={preview}>{t.dl}</a>
                <button onClick={() => setPreview(null)}>{t.close}</button>
              </span>
            </div>
            <iframe src={'/' + preview} title={preview} />
          </div>
        </div>
      )}
    </section>
  )
}
