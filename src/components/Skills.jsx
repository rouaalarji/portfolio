export default function Skills({ t }) {
  const P = t.pn // noms des projets (traduits)
  // [catégorie, technologies, projets où elles ont servi]
  const rows = [
    ['langs', ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'PHP', 'C#', 'Dart'], [P.sf, P.ano, P.doc, P.rh, P.cpg, P.avc]],
    ['web', ['React.js', 'Next.js', 'Vite', 'Node.js', 'Express.js', 'NestJS', 'FastAPI', 'Jakarta EE', 'Bootstrap', 'Tailwind CSS', 'HTML / CSS', 'API REST'], [P.sf, P.rh, P.doc, P.crm]],
    ['mobile', ['Flutter', 'Dart', 'Provider'], [P.avc]],
    ['ai', ['Machine Learning', 'Deep Learning', 'XGBoost', 'scikit-learn', t.bayes, 'LLM', 'RAG', t.agents], [P.sf, P.rh, P.ano, P.doc, P.lead]],
    ['db', ['MySQL', 'PostgreSQL', 'SQLite', 'Supabase', 'MongoDB', 'ChromaDB'], [P.sf, P.rh, P.doc, P.avc, P.cpg]],
    ['tools', ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Docker Compose', 'Pytest', 'VS Code'], [P.ano, P.doc, P.lead]],
  ]
  return (
    <section id="competences" className="sec alt">
      <div className="container">
        <h2 className="sect reveal">{t.skillsT}</h2>
        <div className="skgrid">
          {rows.map(([k, items, used], i) => (
            <div className="skc reveal" key={k}>
              <span className="skn">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t.sk[k]}</h3>
              <p className="skl">{items.map((x, j) => <span key={x}>{x}{j < items.length - 1 && <i> · </i>}</span>)}</p>
              <div className="sku"><small>{t.used}</small>{used.join(' · ')}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
