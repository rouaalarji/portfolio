import { useState } from 'react'
import LOGOS from '../logos.json' // logos disponibles dans public/logos/

const CASE_IDS = ['sf', 'doc', 'ano', 'rh', 'cpg'] // projets qui ont un onglet d'étude de cas
const mono = (n) => { const u = n.replace(/[^A-Z]/g, ''); return u.length >= 2 ? u.slice(0, 2) : n.slice(0, 2) }
const Chip = ({ n, k }) => (
  <span className="tchip">
    {k && LOGOS.includes(k) ? <img src={`/logos/${k}.svg`} alt="" width="20" height="20" loading="lazy" /> : <span className="mono">{mono(n)}</span>}
    {n}
  </span>
)

export default function Skills({ t }) {
  const P = t.pn
  const [flipped, setFlipped] = useState({}) // cartes retournées : { web: true, ... }
  const toggle = (k) => setFlipped((f) => ({ ...f, [k]: !f[k] }))
  // Clic sur un projet au dos d'une carte : ouvre son onglet dans la section Projets, puis y défile
  const go = (id) => {
    window.dispatchEvent(new CustomEvent('open-project', { detail: id }))
    document.getElementById('projets')?.scrollIntoView({ behavior: 'smooth' })
  }

  // [catégorie, [[nom, logo]], clés des projets où elles ont servi]
  const rows = [
    ['langs', [['Python', 'python'], ['JavaScript', 'javascript'], ['TypeScript', 'typescript'], ['SQL'], ['Java', 'java'], ['PHP', 'php'], ['C#', 'csharp'], ['Dart', 'dart']], ['sf', 'ano', 'doc', 'rh', 'cpg', 'avc']],
    ['web', [['React.js', 'react'], ['Next.js', 'nextjs'], ['Vite', 'vite'], ['Node.js', 'nodejs'], ['Express.js', 'express'], ['NestJS', 'nestjs'], ['FastAPI', 'fastapi'], ['Jakarta EE', 'jakartaee'], ['Bootstrap', 'bootstrap'], ['Tailwind CSS', 'tailwind'], ['HTML', 'html'], ['CSS', 'css'], ['API REST']], ['sf', 'rh', 'doc', 'crm']],
    ['mobile', [['Flutter', 'flutter'], ['Dart', 'dart'], ['Provider']], ['avc']],
    ['ai', [['Machine Learning'], ['Deep Learning'], ['XGBoost', 'xgboost'], ['scikit-learn', 'sklearn'], ['pandas', 'pandas'], [t.bayes], ['LLM'], ['RAG'], [t.agentsS], ['LangGraph'], ['Groq', 'groq'], ['Llama 3']], ['sf', 'rh', 'ano', 'doc', 'lead']],
    ['db', [['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['SQLite', 'sqlite'], ['Supabase', 'supabase'], ['MongoDB', 'mongodb'], ['ChromaDB']], ['sf', 'rh', 'doc', 'avc', 'cpg']],
    ['tools', [['Git', 'git'], ['GitHub', 'github'], ['GitHub Actions', 'githubactions'], ['Docker', 'docker'], ['Docker Compose', 'docker'], ['Pytest', 'pytest'], ['XAMPP', 'xampp'], ['VS Code', 'vscode']], ['ano', 'doc', 'lead']],
  ]
  return (
    <section id="competences" className="sec alt">
      <div className="container">
        <div className="shead reveal"><span>02</span><h2>{t.skillsT}</h2></div>
        <div className="skgrid">
          {rows.map(([k, items, used], i) => {
            const on = !!flipped[k]
            const num = String(i + 1).padStart(2, '0')
            return (
              <div className={'skflip reveal' + (on ? ' on' : '')} key={k} role="button" tabIndex={0} aria-pressed={on}
                onClick={() => toggle(k)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(k))}>
                <div className="skin">
                  <div className="skc skf front">
                    <span className="skn">{num}</span>
                    <h3>{t.sk[k]}</h3>
                    <div className="chips">{items.map(([n, lg]) => <Chip key={n} n={n} k={lg} />)}</div>
                    <div className="sku"><span className="rot">↻</span>{t.flipHint}</div>
                  </div>
                  <div className="skc skf back">
                    <span className="skn">{num}</span>
                    <h3>{t.sk[k]}</h3>
                    <small className="usedt">{t.used}</small>
                    <ul className="usedl">
                      {used.map((u) => (
                        <li key={u}>
                          {CASE_IDS.includes(u)
                            ? <button tabIndex={on ? 0 : -1} onClick={(e) => { e.stopPropagation(); go(u) }}>{P[u]}<span>→</span></button>
                            : <span className="nolink">{P[u]}</span>}
                        </li>
                      ))}
                    </ul>
                    <div className="sku"><span className="rot">↻</span>{t.flipBack}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
