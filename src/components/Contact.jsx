import { useState, useEffect } from 'react'

const EMAIL = 'roua.alarji@isimg.tn'
const CVS = [['fr', 'CV_Roua_Alarji_FR.pdf'], ['en', 'CV_Roua_Alarji_EN.pdf']] // fichiers dans public/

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
          <div className="col-lg-6 reveal">
            <span className="eyebrow">{t.ctT}</span>
            <h2>{t.ch1} <em>{t.ch2}</em></h2>
            <p className="clead">{t.ctP}</p>
            <div className="avl"><span className="pulse" />{t.avail}</div>
          </div>

          <div className="col-lg-6 reveal">
            <div className="clist">
              <div className="crow">
                <span className="clab">E-mail</span>
                <a className="cval" href={'mailto:' + EMAIL}>{EMAIL}</a>
                <button className="clink" onClick={copy}>{copied ? t.copied : t.copy}</button>
              </div>
              <a className="crow" href="https://linkedin.com/in/roua-arji-b660b72a6" target="_blank" rel="noopener noreferrer">
                <span className="clab">LinkedIn</span><span className="cval">linkedin.com/in/roua-arji</span><span className="carr2">↗</span>
              </a>
              <a className="crow" href="https://github.com/rouaalarji" target="_blank" rel="noopener noreferrer">
                <span className="clab">GitHub</span><span className="cval">github.com/rouaalarji</span><span className="carr2">↗</span>
              </a>
              {CVS.map(([k, file]) => (
                <div className="crow" key={k}>
                  <span className="clab">CV</span>
                  <span className="cval">{t['cv' + k]} <small>PDF</small></span>
                  <span className="cacts">
                    <button className="clink" onClick={() => view(file)}>{t.view}</button>
                    {/* download garde le nom du fichier : CV_Roua_Alarji_... */}
                    <a className="clink" href={'/' + file} download={file}>{t.dl}</a>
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
