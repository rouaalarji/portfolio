import { useState, useRef, useEffect } from 'react'
import LOGOS from '../logos.json' // logos disponibles dans public/logos/

const CASE_IDS = ['cg', 'sf', 'doc', 'ano', 'rh', 'cpg'] // projets qui ont un onglet d'étude de cas
const STAGE = 540 // taille (px) de la scène d'orbite ; elle est réduite automatiquement sur petit écran
const mono = (n) => { const u = n.replace(/[^A-Z]/g, ''); return u.length >= 2 ? u.slice(0, 2) : n.slice(0, 2) }

// Une pastille d'outil : logo si disponible, sinon initiales
const Badge = ({ n, k, i }) => (
  <div className="badge" style={{ '--i': i }}>
    {k && LOGOS.includes(k) ? <img src={`/logos/${k}.svg`} alt="" /> : <span className="mono2">{mono(n)}</span>}
    <span className="tname">{n}</span>
  </div>
)

// Répartit les outils sur 1 ou 2 anneaux selon leur nombre
const rings = (items) => {
  const n = items.length
  if (n <= 8) return [{ R: n <= 4 ? 130 : 170, list: items, dur: 50, rev: false, off: 0 }]
  const outer = Math.ceil(n * 0.58)
  return [
    { R: 210, list: items.slice(0, outer), dur: 64, rev: false, off: 0 },
    { R: 115, list: items.slice(outer), dur: 44, rev: true, off: 25 },
  ]
}

export default function Skills({ t }) {
  const P = t.pn
  const [sel, setSel] = useState('langs')   // catégorie choisie
  const wrap = useRef(null)
  const stageRef = useRef(null)

  // Adapte la taille de la scène à la largeur disponible (variable CSS --s)
  useEffect(() => {
    const el = wrap.current
    const fit = () => el.style.setProperty('--s', Math.min(1, el.clientWidth / STAGE))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Clic sur un projet : ouvre son onglet dans la section Projets, puis y défile
  const go = (id) => {
    window.dispatchEvent(new CustomEvent('open-project', { detail: id }))
    document.getElementById('projets')?.scrollIntoView({ behavior: 'smooth' })
  }
  const pick = (k) => {
    setSel(k)
    if (window.innerWidth < 992) setTimeout(() => stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60)
  }

  // [catégorie, [[nom, logo]], clés des projets où elles ont servi]
  const rows = [
    ['langs', [['Python', 'python'], ['JavaScript', 'javascript'], ['TypeScript', 'typescript'], ['SQL'], ['Java', 'java'], ['PHP', 'php'], ['C#', 'csharp'], ['Dart', 'dart']], ['cg', 'sf', 'ano', 'doc', 'rh', 'cpg', 'avc']],
    ['web', [['React.js', 'react'], ['Next.js', 'nextjs'], ['Vite', 'vite'], ['Node.js', 'nodejs'], ['Express.js', 'express'], ['NestJS', 'nestjs'], ['FastAPI', 'fastapi'], ['Jakarta EE', 'jakartaee'], ['Bootstrap', 'bootstrap'], ['Tailwind CSS', 'tailwind'], ['HTML', 'html'], ['CSS', 'css'], ['API REST']], ['cg', 'sf', 'rh', 'doc', 'crm']],
    ['mobile', [['Flutter', 'flutter'], ['Dart', 'dart'], ['Provider']], ['avc']],
    ['ai', [['Machine Learning'], ['Deep Learning'], ['XGBoost', 'xgboost'], ['scikit-learn', 'sklearn'], ['pandas', 'pandas'], [t.bayes], ['LLM'], ['RAG'], [t.agentsS], ['LangGraph'], ['Groq', 'groq'], ['Llama 3']], ['cg', 'sf', 'rh', 'ano', 'doc', 'lead']],
    ['db', [['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['SQLite', 'sqlite'], ['Supabase', 'supabase'], ['MongoDB', 'mongodb'], ['ChromaDB']], ['cg', 'sf', 'rh', 'doc', 'avc', 'cpg']],
    ['tools', [['Git', 'git'], ['GitHub', 'github'], ['GitHub Actions', 'githubactions'], ['Docker', 'docker'], ['Docker Compose', 'docker'], ['Pytest', 'pytest'], ['XAMPP', 'xampp'], ['Ruff'], ['Bandit'], ['VS Code', 'vscode']], ['cg', 'ano', 'doc', 'lead']],
  ]
  const idx = rows.findIndex((r) => r[0] === sel)
  const [, items, used] = rows[idx]
  let counter = 0 // numéro d'apparition des outils (pour l'animation en cascade)

  return (
    <section id="competences" className="sec alt">
      <div className="container">
        <div className="shead reveal"><span>02</span><h2>{t.skillsT}</h2></div>
        <div className="sk2">
          {/* Colonne de gauche : les catégories (restent toujours visibles) */}
          <div className="skl2 reveal">
            {rows.map(([k, its], i) => (
              <button key={k} className={'skcard' + (sel === k ? ' on' : '')} onClick={() => pick(k)} aria-pressed={sel === k}>
                <span className="skn">{String(i + 1).padStart(2, '0')}</span>
                <span><h3>{t.sk[k]}</h3><small>{its.length} {t.tools}</small></span>
                <span className="mini">{its.filter(([, lg]) => lg && LOGOS.includes(lg)).slice(0, 4).map(([n, lg]) => <img key={n} src={`/logos/${lg}.svg`} alt="" />)}</span>
              </button>
            ))}
          </div>

          {/* Colonne de droite : les outils de la catégorie, en cercle qui tourne */}
          <div className="stagecol reveal" ref={stageRef}>
            <div className="stagewrap" ref={wrap}>
              <div className="stage" key={sel}>
                {rings(items).map((r, ri) => (
                  <div key={ri}>
                    <span className="orb" style={{ width: r.R * 2, height: r.R * 2 }} />
                    <div className={'ring' + (r.rev ? ' rev' : '')} style={{ '--d': `${r.dur}s` }}>
                      {r.list.map(([n, lg]) => {
                        const a = r.off + (360 / r.list.length) * r.list.indexOf(r.list.find((x) => x[0] === n))
                        return (
                          <div className="tool" key={n} style={{ '--a': `${a}deg`, '--R': `${r.R}px` }}>
                            <div className="tin1" style={{ '--a': `${a}deg` }}>
                              <div className="tin2"><Badge n={n} k={lg} i={counter++} /></div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
                <div className="core"><b>{String(idx + 1).padStart(2, '0')}</b><h3>{t.sk[sel]}</h3><small>{items.length} {t.tools}</small></div>
              </div>
            </div>

            <div className="usedrow">
              <small>{t.used}</small>
              {used.map((u) => CASE_IDS.includes(u)
                ? <button key={u} className="ubtn" onClick={() => go(u)}>{P[u]} →</button>
                : <span key={u} className="ubtn nl">{P[u]}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
