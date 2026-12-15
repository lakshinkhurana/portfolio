import { StrictMode } from 'react'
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
        <a className="button" href="https://github.com/lakshinkhurana?tab=repositories">View projects</a>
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
