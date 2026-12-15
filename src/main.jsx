import { StrictMode, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/vt323/latin-400.css'
import Computer from './Computer'
import './style.css'

const details = [
  ['Focus', 'Applied AI / ML'],
  ['Languages', 'Python, C++, SQL'],
  ['Frameworks', 'PyTorch, FastAPI'],
  ['Education', 'MAIT, 2027'],
]

function Projects() {
  const dialog = useRef(null)

  return (
    <>
      <button className="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        View projects
      </button>
      <dialog ref={dialog} aria-labelledby="projects-title" closedby="any">
        <header>
          <h2 id="projects-title">Selected projects</h2>
          <button aria-label="Close" onClick={() => dialog.current.close()}>[x]</button>
        </header>
        <article>
          <h3>Kodeks</h3>
          <p>
            A GitHub app that looks up related code before it reviews a pull
            request. It posts comments directly on the lines that changed.
          </p>
          <a href="https://lakshinkhurana.github.io/kodeks/">Live site ↗</a>
          <a href="https://github.com/lakshinkhurana/kodeks">Source code ↗</a>
        </article>
        <article>
          <h3>Music Transformer</h3>
          <p>
            I trained an eight-layer Transformer on Bach chorales using PyTorch
            and a TPU. It composes music by predicting one musical event at a time.
          </p>
          <a href="https://github.com/lakshinkhurana/music-transformer">Source code ↗</a>
        </article>
        <footer>
          <a href="https://github.com/lakshinkhurana">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/lakshin-khurana-b610402a1/">LinkedIn ↗</a>
        </footer>
      </dialog>
    </>
  )
}

function Introduction() {
  return (
    <section className="intro">
      <h1>Lakshin <em>Khurana.</em></h1>
      <p className="lead">
        I’m an engineering student at MAIT. I built a GitHub app that reviews
        pull requests and trained a Transformer on Bach chorales to see what
        music it would write.
      </p>
      <div className="actions">
        <Projects />
        <a className="contact" href="mailto:lakshinkhurana@gmail.com">Email me ↗</a>
      </div>
      <dl className="details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Portfolio() {
  return (
    <main>
      <Introduction />
      <Computer message="Hello, I’m Lakshin. My computer is learning to compose music. Bach is teaching it." />
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>,
)
