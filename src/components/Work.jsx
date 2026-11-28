import { projects } from '../data'

export default function Work() {
  return (
    <section id="work">
      <h2><span className="c">//</span> selected work</h2>
      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.name}>
            <div className="meta">
              <span>{p.kind}</span>
              <span className={`status ${p.status}`}>{p.status}</span>
            </div>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="project-links">
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">live site ↗</a>}
              {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">source ↗</a>}
              {p.privateRepo && <span>source: private</span>}
              {p.sourcePending && <span>source: not public yet</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
