export default function About({ t }) {
  return (
    <section id="profil" className="sec">
      <div className="container">
        <div className="shead reveal"><span>01</span><h2>{t.aboutT}</h2></div>
        <div className="row g-5">
          <div className="col-lg-7 reveal">
            <p className="about-lg">{t.about}</p>
            {/* Chiffres clés : modifie-les dans i18n.js (clé kpis) */}
            <div className="kpis">
              {t.kpis.map(([v, l]) => <div className="kpi" key={l}><b>{v}</b><span>{l}</span></div>)}
            </div>
          </div>
          <div className="col-lg-5 reveal">
            <div className="infocard">
              <div className="info"><small>{t.eduT}</small>{t.edu.map((e) => <p className="dot" key={e}>{e}</p>)}</div>
              <div className="info"><small>{t.langT}</small><p>{t.lang}</p></div>
              <div className="info"><small>{t.intT}</small><p>{t.int}</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
