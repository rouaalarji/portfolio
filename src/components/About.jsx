export default function About({ t }) {
  return (
    <section id="profil" className="sec">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6 reveal">
            <h2 className="sect">{t.aboutT}</h2>
            <p className="about-txt">{t.about}</p>
          </div>
          <div className="col-lg-6 reveal">
            {/* Chaque bloc : titre en petites capitales + contenu */}
            <div className="info"><small>{t.eduT}</small>{t.edu.map((e) => <p key={e}>{e}</p>)}</div>
            <div className="info"><small>{t.langT}</small><p>{t.lang}</p></div>
            <div className="info"><small>{t.intT}</small><p>{t.int}</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
