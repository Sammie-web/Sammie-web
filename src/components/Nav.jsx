import { profile } from '../data'

const links = ['work', 'exp', 'stack', 'about', 'contact']
const ids = { work: 'work', exp: 'experience', stack: 'stack', about: 'about', contact: 'contact' }

export default function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top">
        <span className="prompt">{profile.handle}:~$</span>
      </a>
      <nav aria-label="Main">
        {links.map((l) => (
          <a key={l} href={`#${ids[l]}`}>{l}</a>
        ))}
      </nav>
    </header>
  )
}
