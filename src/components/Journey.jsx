export default function Journey({ t }) {
  // Chronologie façon "pipeline" : chaque étape est validée, la dernière est la prochaine à déployer
  return (
    <section id="parcours" className="sec alt">
      <div className="container">
        <div className="shead reveal"><span>04</span><h2>{t.parT}</h2></div>
        <div className="tl">
          {t.steps.map(([per, type, title, place, text]) => (
            <div className={'tstep reveal ' + type} key={per + title}>
              <div className="tper">{per}</div>
              <div className="tbody">
                <span className="tty">{t.ty[type]}</span>
                <h3>{title}</h3>
                {place && <p className="tpl">{place}</p>}
                {text && <p className="ttx">{text}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
