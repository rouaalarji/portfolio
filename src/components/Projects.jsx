import { useState } from 'react'

export default function Projects({ t }) {
  const [zoom, setZoom] = useState(null) // nom de l'image agrandie, ex. "sf-2"
  // Pour ajouter une étude de cas : une entrée ici + un bloc dans i18n.js + des images public/img/<id>-1.jpg ...
  const cases = [
    { id: 'sf', title: 'Save Food', github: 'https://github.com/rouaalarji/savefood-pfa-project', tags: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Python', 'XGBoost', 'LLaMA 3', 'Groq'], ...t.sf },
    { id: 'cpg', tags: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML / CSS', 'XAMPP'], ...t.cpg },
  ]
  return (
    <section id="projets" className="sec">
      <div className="container">
        <h2 className="sect reveal">{t.projT}</h2>

        {cases.map((c) => {
          // Schéma d'architecture : colonnes de blocs reliées par des flèches
          const cols = c.cols || [[c.arch[0]], [c.arch[1]], c.arch.slice(2)]
          return (
            <article className="case reveal" key={c.id}>
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                <div>
                  <span className="eyebrow">{t.case}</span>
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

              <h4 className="lbl">{t.lp[4]}</h4>
              <div className="gal">
                {c.shots.map((s, i) => (
                  <figure key={s} onClick={() => setZoom(`${c.id}-${i + 1}`)}>
                    <img src={`/img/${c.id}-${i + 1}.jpg`} alt={s} loading="lazy" />
                    <figcaption>{s}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="d-flex flex-wrap gap-2 mt-4">{c.tags.map((x) => <span className="tg" key={x}>{x}</span>)}</div>
            </article>
          )
        })}

        <h3 className="others reveal">{t.others}</h3>
        <div className="row g-4">
          {t.more.map(([ti, da, tx, tags]) => (
            <div className="col-lg-4 reveal" key={ti}>
              <div className="pcard">
                <small>{da}</small><h4>{ti}</h4><p>{tx}</p>
                <div className="d-flex flex-wrap gap-2">{tags.map((x) => <span className="tg" key={x}>{x}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {zoom && <div className="lightbox" onClick={() => setZoom(null)}><img src={`/img/${zoom}.jpg`} alt="" /></div>}
    </section>
  )
}
