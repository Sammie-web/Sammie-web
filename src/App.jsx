import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Experience from './components/Experience'
import Stack from './components/Stack'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <About />
        <Contact />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} sammie-web, exit code 0</span>
        <a href="#top">^ back_to_top</a>
      </footer>
    </>
  )
}
