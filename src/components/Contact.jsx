export default function Contact({ t }) {
  return (
    <section id="contact" className="sec">
      <div className="container">
        <div className="ctbox reveal">
          <span className="eyebrow justify-content-center">{t.ctT}</span>
          <h2>{t.ctH}</h2>
          <p>{t.ctP}</p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <a className="btn btn-ink" href="mailto:roua.alarji@isimg.tn">{t.ctB}</a>
            <a className="btn btn-line" href="https://linkedin.com/in/roua-arji-b660b72a6" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn btn-line" href="https://github.com/rouaalarji" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <div className="d-flex flex-wrap gap-3 justify-content-center mt-3 small">
            <a className="ctl" href="/cv-fr.pdf" download>CV Français</a>
            <a className="ctl" href="/cv-en.pdf" download>CV English</a>
          </div>
        </div>
      </div>
    </section>
  )
}
