import { education, experience } from '../data'

export default function Experience() {
  return (
    <section id="experience">
      <h2><span className="c">//</span> git log --author=sammie</h2>
      <ol className="log">
        {experience.map((e) => (
          <li key={e.role}>
            <div className="when">{e.when}</div>
            <div>
              <h3>{e.role}</h3>
              <div className="org">{e.org}</div>
              <p>{e.text}</p>
              <ul className="tags">{e.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="group sub">education</h3>
      <ol className="log education-list">
        {education.map((item) => (
          <li key={item.qualification}>
            <div className="when">{item.when}</div>
            <div>
              <h3>{item.qualification}</h3>
              <div className="org">{item.institution}</div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
