import { profile } from '../data'

export default function Contact() {
  return (
    <section id="contact">
      <h2><span className="c">//</span> contact</h2>
      <p className="lead">Need a developer who ships?</p>
      <p>Open to full-time roles and freelance work. I reply fast.</p>
      <div className="actions">
        <a className="btn" href={`mailto:${profile.email}`}>./send_mail</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">github</a>
        <a className="btn" href={profile.portfolio} target="_blank" rel="noreferrer">portfolio</a>
      </div>
    </section>
  )
}
