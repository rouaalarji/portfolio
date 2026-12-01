import { useEffect, useRef, useState } from 'react'
import { profile, skills, projects, roles, stats, timeline } from './data'

function useTyping(words) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del) {
        setText(w.slice(0, text.length + 1))
        if (text.length + 1 === w.length) setTimeout(() => setDel(true), 1300)
      } else {
        setText(w.slice(0, text.length - 1))
        if (text.length <= 1) { setDel(false); setI(i + 1) }
      }
    }, del ? 35 : 75)
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return text
}

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

function Counter({ to }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const k = Math.min((t - t0) / 1400, 1)
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{v}</span>
}

function Frame({ project }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.3)
  useEffect(() => {
    const el = box.current
    const update = () => setScale(el.clientWidth / 1280)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <a className="frame" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Ouvrir ${project.title}`}>
      <div className="frame-bar"><i /><i /><i /><span>{project.demo.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span></div>
      <div className="frame-screen" ref={box}>
        {project.image
          ? <img src={project.image} alt={`Capture de ${project.title}`} loading="lazy" />
          : <iframe src={project.demo} title={`Aperçu de ${project.title}`} loading="lazy" tabIndex={-1} style={{ transform: `scale(${scale})` }} />}
      </div>
    </a>
  )
}

function ProjectCard({ project }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <article className="card" onMouseMove={move}>
      <Frame project={project} />
      <div className="card-body">
        <span className="chip">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tags">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="actions">
          <a className="btn btn-grad" href={project.demo} target="_blank" rel="noreferrer">Voir le site</a>
          <a className="btn btn-ghost" href={project.code} target="_blank" rel="noreferrer">Voir le code</a>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const typed = useTyping(roles)
  const categories = ['Tous', ...new Set(projects.map((p) => p.category))]
  const [filter, setFilter] = useState('Tous')
  const shown = filter === 'Tous' ? projects : projects.filter((p) => p.category === filter)
  const marquee = [...skills.flatMap((s) => s.items)]

  return (
    <>
      <div className="bg" aria-hidden="true"><span className="b1" /><span className="b2" /><span className="b3" /></div>

      <header className="nav">
        <a href="#top" className="brand"><b>R</b>oua</a>
        <nav aria-label="Navigation principale">
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a href="#competences">Compétences</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="status"><span className="dot" />Disponible pour un PFE à partir de janvier 2027</p>
            <p className="hello">Bonjour, je suis</p>
            <h1>{profile.name}</h1>
            <p className="typing">{typed}<span className="caret" /></p>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <a className="btn btn-grad" href="#projets">Découvrir mes projets</a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              {profile.cv && <a className="btn btn-ghost" href={profile.cv} download>Mon CV</a>}
            </div>
          </div>

          <div className="code-card" aria-hidden="true">
            <div className="code-bar"><i /><i /><i /><span>Roua.jsx</span></div>
<pre>{`const roua = {
  role: "Développeuse React",
  stack: ["React", "Redux", "Node"],
  projets: ${projects.length},
  stages: 4,
  pfe: "Janvier 2027",
  disponible: true,
}

export default function Hello() {
  return <Portfolio dev={roua} />
}`}</pre>
          </div>
        </section>

        <section className="stats">
          {stats.map((s) => (
            <div key={s.label}><strong><Counter to={s.n} /></strong><span>{s.label}</span></div>
          ))}
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">{[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}</div>
        </div>

        <section id="projets" className="section">
          <Reveal>
            <div className="section-head">
              <div>
                <h2>Mes projets React</h2>
                <p className="sub">Chaque aperçu est le vrai site déployé. Cliquez pour l'ouvrir.</p>
              </div>
              <div className="filters" role="group" aria-label="Filtrer les projets">
                {categories.map((c) => <button key={c} className={c === filter ? 'on' : ''} onClick={() => setFilter(c)}>{c}</button>)}
              </div>
            </div>
          </Reveal>
          <div className="grid">
            {shown.map((p, i) => <Reveal key={p.title} delay={(i % 3) * 90}><ProjectCard project={p} /></Reveal>)}
          </div>
        </section>

        <section id="parcours" className="section">
          <Reveal><h2>Mon parcours</h2></Reveal>
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.title} delay={i * 100}>
                <div className="t-item">
                  <span className="t-when">{t.when}</span>
                  <h3>{t.title}</h3>
                  <p className="t-place">{t.place}</p>
                  <p>{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="competences" className="section">
          <Reveal><h2>Compétences</h2></Reveal>
          <div className="skills">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 100}>
                <div className="skill-box">
                  <h3>{s.group}</h3>
                  <ul className="tags">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <Reveal>
            <div className="contact">
              <h2>Travaillons ensemble</h2>
              <p>Un stage PFE, une collaboration ou une question sur l'un de mes projets : écrivez-moi.</p>
              <div className="actions center">
                {profile.email && <a className="btn btn-grad" href={`mailto:${profile.email}`}>Envoyer un e-mail</a>}
                {profile.linkedin && <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
                <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} {profile.name}. Réalisé avec React et Vite.</footer>
    </>
  )
}
