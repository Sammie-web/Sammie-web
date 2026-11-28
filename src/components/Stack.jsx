import { stack, principles } from '../data'

export default function Stack() {
  return (
    <section id="stack">
      <h2><span className="c">//</span> stack and principles</h2>
      <div className="cols">
        {stack.map((g) => (
          <div key={g.group}>
            <h3 className="group">[{g.group}]</h3>
            <ul className="plain">{g.items.map((i) => <li key={i}>- {i}</li>)}</ul>
          </div>
        ))}
      </div>
      <h3 className="group sub">principles</h3>
      <ol className="principles">
        {principles.map((p) => <li key={p}>{p}</li>)}
      </ol>
    </section>
  )
}
