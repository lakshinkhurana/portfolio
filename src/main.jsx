import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource/vt323/latin-400.css'
import '@fontsource/caveat/latin-500.css'
import Desktop from './Desktop'
import Icon from './Icon'
import { sections } from './Sections'
import './style.css'

function Portfolio() {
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
              I’m an engineering student at MAIT. I built a code reviewer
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
        <span>© {new Date().getFullYear()} Lakshin Khurana</span>
        <a href="#top">Back to top ↑</a>
      </footer>
      {import.meta.env.MODE === 'vercel' && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' && (
        <Analytics beforeSend={event => ({ ...event, url: event.url.split(/[?#]/)[0] })} />
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode><Portfolio /></StrictMode>,
)
