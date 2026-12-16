import LOGOS from '../logos.json' // liste des logos disponibles dans public/logos/

// Pastille de technologie : logo si disponible, sinon initiales
const mono = (n) => { const u = n.replace(/[^A-Z]/g, ''); return u.length >= 2 ? u.slice(0, 2) : n.slice(0, 2) }
const Chip = ({ n, k }) => (
  <span className="tchip">
    {k && LOGOS.includes(k) ? <img src={`/logos/${k}.svg`} alt="" width="20" height="20" loading="lazy" /> : <span className="mono">{mono(n)}</span>}
    {n}
  </span>
)

export default function Skills({ t }) {
  const P = t.pn
  // [catégorie, [[nom, fichier logo]], projets où elles ont servi]
  const rows = [
    ['langs', [['Python', 'python'], ['JavaScript', 'javascript'], ['TypeScript', 'typescript'], ['SQL'], ['Java', 'java'], ['PHP', 'php'], ['C#', 'csharp'], ['Dart', 'dart']], [P.sf, P.ano, P.doc, P.rh, P.cpg, P.avc]],
    ['web', [['React.js', 'react'], ['Next.js', 'nextjs'], ['Vite', 'vite'], ['Node.js', 'nodejs'], ['Express.js', 'express'], ['NestJS', 'nestjs'], ['FastAPI', 'fastapi'], ['Jakarta EE', 'jakartaee'], ['Bootstrap', 'bootstrap'], ['Tailwind CSS', 'tailwind'], ['HTML', 'html'], ['CSS', 'css'], ['API REST']], [P.sf, P.rh, P.doc, P.crm]],
    ['mobile', [['Flutter', 'flutter'], ['Dart', 'dart'], ['Provider']], [P.avc]],
    ['ai', [['Machine Learning'], ['Deep Learning'], ['XGBoost', 'xgboost'], ['scikit-learn', 'sklearn'], ['pandas', 'pandas'], [t.bayes], ['LLM'], ['RAG'], [t.agentsS], ['LangGraph'], ['Groq', 'groq'], ['Llama 3']], [P.sf, P.rh, P.ano, P.doc, P.lead]],
    ['db', [['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['SQLite', 'sqlite'], ['Supabase', 'supabase'], ['MongoDB', 'mongodb'], ['ChromaDB']], [P.sf, P.rh, P.doc, P.avc, P.cpg]],
    ['tools', [['Git', 'git'], ['GitHub', 'github'], ['GitHub Actions', 'githubactions'], ['Docker', 'docker'], ['Docker Compose', 'docker'], ['Pytest', 'pytest'], ['XAMPP', 'xampp'], ['VS Code', 'vscode']], [P.ano, P.doc, P.lead]],
  ]
  return (
    <section id="competences" className="sec alt">
      <div className="container">
        <div className="shead reveal"><span>02</span><h2>{t.skillsT}</h2></div>
        <div className="skgrid">
          {rows.map(([k, items, used], i) => (
            <div className="skc reveal" key={k}>
              <span className="skn">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t.sk[k]}</h3>
              <div className="chips">{items.map(([n, lg]) => <Chip key={n} n={n} k={lg} />)}</div>
              <div className="sku"><small>{t.used}</small>{used.join(' · ')}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
