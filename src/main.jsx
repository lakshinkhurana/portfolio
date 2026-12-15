import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource/vt323/latin-400.css'
import '@fontsource/caveat/latin-500.css'
import Portfolio from './Portfolio'
import ProjectPage from './ProjectPage'
import './style.css'

const root = document.getElementById('root')
const prerendered = root.hasChildNodes()
const slug = prerendered
  ? root.dataset.project
  : import.meta.env.DEV && /^\/projects\/(kodeks|music-transformer)\/?$/.exec(location.pathname)?.[1]

const page = (
  <StrictMode>
    {slug
      ? <ProjectPage slug={slug} />
      : <Portfolio year={root.dataset.year ?? new Date().getFullYear()} />}
    {import.meta.env.MODE === 'vercel' && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' && (
      <Analytics beforeSend={event => ({ ...event, url: event.url.split(/[?#]/)[0] })} />
    )}
  </StrictMode>
)

if (prerendered) {
  hydrateRoot(root, page)
} else {
  createRoot(root).render(page)
}
