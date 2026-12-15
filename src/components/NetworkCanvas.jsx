import { useEffect, useRef } from 'react'

const LABELS = ['React', 'Node.js', 'MongoDB', 'Flutter', 'Machine Learning', 'CRM / ERP', 'Docker', 'API REST']

export default function NetworkCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches // pas d'animation si l'utilisateur la refuse
    const m = { x: -999, y: -999 } // position de la souris
    let w, h, raf, pts = []

    const init = () => {
      const r = c.parentElement.getBoundingClientRect(), d = devicePixelRatio || 1
      w = r.width; h = r.height
      c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0)
      const n = Math.min(70, Math.floor(w / 18))
      pts = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        l: LABELS[i] || null, // les premiers noeuds portent le nom d'une technologie
      }))
    }

    const draw = () => {
      g.clearRect(0, 0, w, h)
      for (const p of pts) {
        if (!still) {
          const dx = p.x - m.x, dy = p.y - m.y, dd = Math.hypot(dx, dy)
          if (dd < 120) { p.x += (dx / dd) * 0.9; p.y += (dy / dd) * 0.9 } // répulsion douce
          p.x += p.vx; p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
        }
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) { // liens entre noeuds proches
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 140) { g.strokeStyle = `rgba(91,63,158,${0.22 * (1 - d / 140)})`; g.beginPath(); g.moveTo(pts[i].x, pts[i].y); g.lineTo(pts[j].x, pts[j].y); g.stroke() }
        }
        const dm = Math.hypot(pts[i].x - m.x, pts[i].y - m.y) // liens vers la souris (rose)
        if (dm < 180) { g.strokeStyle = `rgba(194,88,127,${0.45 * (1 - dm / 180)})`; g.beginPath(); g.moveTo(pts[i].x, pts[i].y); g.lineTo(m.x, m.y); g.stroke() }
      }
      for (const p of pts) {
        g.fillStyle = p.l ? '#5b3f9e' : 'rgba(91,63,158,.45)'
        g.beginPath(); g.arc(p.x, p.y, p.l ? 4 : 2, 0, 7); g.fill()
        if (p.l) { g.font = '600 12px Inter, sans-serif'; g.fillStyle = 'rgba(29,26,47,.75)'; g.fillText(p.l, p.x + 9, p.y + 4) }
      }
      if (!still) raf = requestAnimationFrame(draw)
    }

    const move = (e) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top }
    init(); draw()
    window.addEventListener('pointermove', move)
    window.addEventListener('resize', init)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('resize', init) }
  }, [])
  return <canvas ref={ref} className="net" aria-hidden="true" />
}
