import Desktop from './Desktop'
import Icon from './Icon'
import { sections } from './Sections'

export default function Portfolio({ year }) {
  return (
    <>
      <header className="masthead wrap" id="top">
        <a href="#top" className="brand" aria-label="Lakshin Khurana, home">
          <Icon name="mac" size={38} /> <i>LK.</i>
        </a>
        <nav aria-label="Page sections">
          {sections.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
      </header>
      <main>
        <div className="hero wrap">
          <div className="intro">
            <h1>Lakshin <em>Khurana.</em></h1>
            <p>
              I’m Lakshin, an engineering student at MAIT. I built a code reviewer
              for GitHub and trained a Transformer to compose music from Bach chorales.
            </p>
            <div className="actions">
              <a className="button" href="#work">View my work <span aria-hidden="true">↓</span></a>
              <a className="link" href="https://github.com/lakshinkhurana">GitHub ↗</a>
            </div>
          </div>
          <Desktop />
        </div>
        {sections.map(({ id, Content }) => (
          <section className="chapter" id={id} key={id}>
            <div className="wrap"><Content /></div>
          </section>
        ))}
      </main>
      <footer className="wrap">
        <span>© {year} Lakshin Khurana</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
