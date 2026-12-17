import { useState, useEffect } from 'react'

const EMAIL = 'roua.alarji@isimg.tn'
const CVS = [['fr', 'CV_Roua_Alarji_FR.pdf'], ['en', 'CV_Roua_Alarji_EN.pdf']] // fichiers dans public/

// Icônes SVG (aucune librairie à installer)
const Ic = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
const Mail = () => <Ic><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Ic>
const Linkedin = () => <Ic><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V17" /><path d="M12 17v-4a2.2 2.2 0 014.4 0v4" /><path d="M12 10.5V17" /><circle cx="8" cy="7.4" r=".5" /></Ic>
const Eye = () => <Ic><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Ic>
const Dl = () => <Ic><path d="M12 4v10" /><path d="M8 11l4 4 4-4" /><path d="M5 19h14" /></Ic>
const File = () => <Ic><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></Ic>

export default function Contact({ t }) {
  const [copied, setCopied] = useState(false)
  const [preview, setPreview] = useState(null) // CV affiché dans la fenêtre d'aperçu

  useEffect(() => { // Échap ferme l'aperçu
    const k = (e) => e.key === 'Escape' && setPreview(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {}
  }
  // Ordinateur : aperçu dans le site. Téléphone : nouvel onglet.
  const view = (file) => (window.innerWidth < 768 ? window.open('/' + file, '_blank', 'noopener') : setPreview(file))

  return (
    <section id="contact" className="csec">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5 reveal">
            <span className="eyebrow">{t.ctT}</span>
            <h2>{t.ch1} <em>{t.ch2}</em></h2>
            <p className="clead">{t.ctP}</p>
            <div className="avl"><span className="pulse" />{t.avail}</div>
          </div>

          <div className="col-lg-7 reveal">
            <div className="cgrid">
              {/* E-mail : carte pleine largeur */}
              <div className="ccard wide">
                <span className="cico"><Mail /></span>
                <span className="clab">E-mail</span>
                <a className="cval" href={'mailto:' + EMAIL}>{EMAIL}</a>
                <span className="cacts">
                  <a className="clink" href={'mailto:' + EMAIL}>{t.write}</a>
                  <button className="clink" onClick={copy}>{copied ? t.copied : t.copy}</button>
                </span>
              </div>

              {/* LinkedIn et GitHub : cartes entièrement cliquables */}
              <a className="ccard" href="https://linkedin.com/in/roua-arji-b660b72a6" target="_blank" rel="noopener noreferrer">
                <span className="cico"><Linkedin /></span>
                <span className="clab">LinkedIn</span>
                <span className="cval">/in/roua-arji</span>
                <span className="carr2">↗</span>
              </a>
              <a className="ccard" href="https://github.com/rouaalarji" target="_blank" rel="noopener noreferrer">
                <span className="cico"><img src="/logos/github.svg" alt="" /></span>
                <span className="clab">GitHub</span>
                <span className="cval">rouaalarji</span>
                <span className="carr2">↗</span>
              </a>

              {/* CV : une carte par langue */}
              {CVS.map(([k, file]) => (
                <div className="ccard" key={k}>
                  <span className="cico"><File /></span>
                  <span className="clab">CV · {k.toUpperCase()}</span>
                  <span className="cval">{t['cv' + k]}</span>
                  <span className="cbtns">
                    <button className="cbtn ghost" onClick={() => view(file)}><Eye />{t.view}</button>
                    {/* download garde le nom du fichier : CV_Roua_Alarji_... */}
                    <a className="cbtn solid" href={'/' + file} download={file}><Dl />{t.dl}</a>
                  </span>
                </div>
              ))}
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
