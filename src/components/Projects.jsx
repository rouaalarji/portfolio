import { useState, useEffect } from 'react'

export default function Projects({ t }) {
  const [zoom, setZoom] = useState(null)   // image agrandie, ex. "rh-2"
  const [active, setActive] = useState('cg') // onglet affiché
  // Reçoit l'événement envoyé par les cartes de compétences et ouvre l'étude de cas demandée
  useEffect(() => {
    const h = (e) => setActive(e.detail)
    window.addEventListener('open-project', h)
    return () => window.removeEventListener('open-project', h)
  }, [])
  // Pour ajouter un projet : une entrée ici + un bloc dans i18n.js + (option) des images public/img/<id>-1.jpg ...
  const cases = [
    { id: 'cg', github: 'https://github.com/rouaalarji/codeguard-ai', tags: ['React', 'TypeScript', 'Tailwind', 'FastAPI', 'PostgreSQL', 'Docker', 'Ruff', 'Bandit', 'Groq', 'Pytest'], ...t.cg },
    { id: 'sf', tab: 'Save Food', title: 'Save Food', github: 'https://github.com/rouaalarji/savefood-pfa-project', tags: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Python', 'XGBoost', 'LLaMA 3', 'Groq'], ...t.sf },
    { id: 'doc', video: '/video/documind-demo.mp4', poster: '/video/documind-poster.jpg', github: 'https://github.com/rouaalarji/documind-ai', tags: ['Next.js', 'TypeScript', 'Tailwind', 'FastAPI', 'PostgreSQL', 'ChromaDB', 'PyMuPDF', 'Groq', 'Docker', 'GitHub Actions'], ...t.doc },
    { id: 'ano', github: 'https://github.com/rouaalarji/it-anomaly-detection', tags: ['Python', 'pandas', 'scikit-learn', 'FastAPI', 'Docker', 'GitHub Actions'], ...t.ano },
    { id: 'rh', github: 'https://github.com/rouaalarji/app_cpg', tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'Bootstrap', 'Groq'], ...t.rh },
    { id: 'cpg', tab: 'CPG Métlaoui', github: 'https://github.com/Rouaarji19/cpg_gestion', tags: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML / CSS', 'XAMPP'], ...t.cpg },
  ]
  const c = cases.find((x) => x.id === active)
  const cols = c.cols || [[c.arch[0]], [c.arch[1]], c.arch.slice(2)] // colonnes du schéma d'architecture

  return (
    <section id="projets" className="sec">
      <div className="container">
        <div className="shead reveal"><span>03</span><h2>{t.projT}</h2></div>

        <div className="ptabs reveal" role="tablist">
          {cases.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === active} className={'ptab' + (x.id === active ? ' on' : '')} onClick={() => setActive(x.id)}>{x.tab}</button>
          ))}
        </div>

        <article className="case fade" key={c.id}>
          <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
              <span className="eyebrow">{t.case}</span>{c.status && <span className="stat-b">{c.status}</span>}
              <h3 className="case-t">{c.title}</h3>
              <p className="sub">{c.sub}</p>
            </div>
            {c.github && <a className="btn btn-line" href={c.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
          </div>

          <div className="row g-4 mb-4">
            <div className="col-lg-7">
              <h4 className="lbl">{t.lp[0]}</h4><p>{c.problem}</p>
              <h4 className="lbl">{t.lp[1]}</h4><p>{c.solution}</p>
            </div>
            <div className="col-lg-5">
              <div className="row g-3">
                {c.metrics.map(([v, l]) => (
                  <div className="col-4 col-lg-12" key={l}><div className="metric"><b>{v}</b><span>{l}</span></div></div>
                ))}
              </div>
            </div>
          </div>

          {/* Vidéo de démonstration (si le projet en a une) */}
          {c.video && (
            <>
              <h4 className="lbl">{t.demo}</h4>
              <video className="vid" controls preload="metadata" playsInline poster={c.poster}><source src={c.video} type="video/mp4" /></video>
            </>
          )}

          <h4 className="lbl">{t.lp[2]}</h4>
          <div className="arch">
            {cols.map((col, i) => (
              <div className="d-contents" key={i}>
                {i > 0 && <span className="ar">→</span>}
                <div className="col-nd">{col.map(([a, b]) => <div className="nd" key={a}><b>{a}</b><small>{b}</small></div>)}</div>
              </div>
            ))}
          </div>

          <h4 className="lbl">{t.lp[3]}</h4>
          <ul className="res">{c.results.map((r) => <li key={r}>{r}</li>)}</ul>

          {c.shots && (
            <>
              <h4 className="lbl">{t.lp[4]}</h4>
              <div className={'gal' + (c.shots.length === 1 ? ' one' : '')}>
                {c.shots.map((s, i) => (
                  <figure key={s} onClick={() => setZoom(`${c.id}-${i + 1}`)}>
                    <img src={`/img/${c.id}-${i + 1}.jpg`} alt={s} loading="lazy" />
                    <figcaption>{s}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
          <div className="d-flex flex-wrap gap-2 mt-4">{c.tags.map((x) => <span className="tg" key={x}>{x}</span>)}</div>
        </article>

        <h3 className="others reveal">{t.others}</h3>
        <div className="row g-4">
          {t.more.map(([ti, da, tx, tags, gh]) => (
            <div className="col-lg-4 reveal" key={ti}>
              <div className="pcard">
                <small>{da}</small><h4>{ti}</h4><p>{tx}</p>
                <div className="d-flex flex-wrap gap-2">{tags.map((x) => <span className="tg" key={x}>{x}</span>)}</div>
                {gh && <a className="pgh" href={gh} target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>}
              </div>
            </div>
          ))}
        </div>
      </div>
      {zoom && <div className="lightbox" onClick={() => setZoom(null)}><img src={`/img/${zoom}.jpg`} alt="" /></div>}
    </section>
  )
}
