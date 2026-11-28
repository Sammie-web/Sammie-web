import { useEffect, useState } from 'react'
import { profile, skillRows } from '../data'

export default function Hero() {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const total = 4
  const [n, setN] = useState(reduce ? total : 1)

  useEffect(() => {
    if (n >= total) return
    const t = setTimeout(() => setN((v) => v + 1), 450)
    return () => clearTimeout(t)
  }, [n])

  return (
    <section className="hero" id="top">
      <div className="term">
        <div className="term-bar">~/sammie-web: whoami</div>
        <div className="term-body">
          <p className="cmd">whoami</p>
          <h1>{profile.name}, {profile.title}</h1>

          {n >= 2 && (
            <>
              <p className="cmd">cat about.txt</p>
              <p className="out">{profile.about}</p>
            </>
          )}

          {n >= 3 && (
            <>
              <p className="cmd">ls -la ./skills</p>
              <ul className="skills">
                {skillRows.map((r) => (
                  <li key={r.dir}><span className="dir">{r.dir}</span> {r.items}</li>
                ))}
                <li><span className="dir">status</span> open_to_work={String(profile.openToWork)}</li>
              </ul>
            </>
          )}

          {n >= 4 && (
            <div className="actions">
              <a className="btn" href="#work">./view_work</a>
              <a className="btn" href={`mailto:${profile.email}`}>./send_mail</a>
              {profile.cv && <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">./open_cv</a>}
            </div>
          )}
          <p className="cmd">{n >= total ? <span className="cursor" aria-hidden="true" /> : null}</p>
        </div>
      </div>
    </section>
  )
}
