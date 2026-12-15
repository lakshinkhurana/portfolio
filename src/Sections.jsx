import { useState } from 'react'
import Icon from './Icon'
import Sequencer from './Sequencer'

const github = 'https://github.com/lakshinkhurana'
const email = 'lakshinkhurana@gmail.com'

function Heading({ icon, children }) {
  return <h2><Icon name={icon} size={48} />{children}</h2>
}

export function ReviewExample() {
  const [caller, setCaller] = useState(false)
  return (
    <div className="review">
      <div className="title-bar"><strong>Example review</strong></div>
      <div className="diff">
        <b>prices.py</b>
        <code>def price(cents):</code>
        <code className="removed">−   return cents / 100</code>
        <code className="added">{'+   return f"${cents/100:.2f}"'}</code>
      </div>
      <div className="review-copy">
        {caller ? (
          <>
            <b>checkout.py</b>
            <code>total += price(cents)</code>
            <p>Adding a string to a number raises a TypeError here.</p>
          </>
        ) : (
          <>
            <b><span aria-hidden="true">◆</span> Kodeks</b>
            <p>Checkout expects a number. Keep the return value numeric and format it for display later.</p>
          </>
        )}
        <button onClick={() => setCaller(!caller)}>{caller ? '← Back to review' : 'Show calling code →'}</button>
      </div>
    </div>
  )
}

function Work() {
  return (
    <>
      <Heading icon="work">Selected <em>work.</em></Heading>
      <article className="project">
        <div className="stage diff-stage"><ReviewExample /></div>
        <div className="story">
          <div className="caption">01 / Developer tools</div>
          <h3>Kodeks</h3>
          <p>A one-line change can break a file you never touched. I built a GitHub app that checks how other parts of the codebase use the function you just edited.</p>
          <p>Kodeks maps which functions call each other, sends the relevant code along with the diff to Gemini, and posts feedback on the changed lines.</p>
          <div className="links">
            {import.meta.env.MODE !== 'demo' && <a href="/projects/kodeks/">Read the Kodeks case study →</a>}
            <a href="https://lakshinkhurana.github.io/kodeks/">Project site ↗</a>
            <a href={github + '/kodeks'}>Source code ↗</a>
          </div>
        </div>
      </article>
      <article className="project">
        <div className="stage music-stage"><Sequencer /></div>
        <div className="story">
          <div className="caption">02 / Machine learning</div>
          <h3>Music Transformer</h3>
          <p>I trained a Transformer on Bach chorales to predict the next pitch. Give it three notes and it writes the rest of the melody, one note at a time.</p>
          <p>My first model looked remarkably accurate. It had learned to predict the padding at the end of each sequence. I excluded those positions from the loss so the score would reflect the music.</p>
          <div className="links">
            {import.meta.env.MODE !== 'demo' && <a href="/projects/music-transformer/">Read the Music Transformer case study →</a>}
            <a href={github + '/music-transformer/blob/main/music_transformer.ipynb'}>Training notebook ↗</a>
            <a href={github + '/music-transformer'}>Source code ↗</a>
          </div>
        </div>
      </article>
    </>
  )
}

function Experience() {
  return (
    <>
      <Heading icon="experience">Experience.</Heading>
      <article className="job">
        <div className="caption">Oct – Dec 2025</div>
        <div><h3>Unstop</h3><i>Content Development Intern</i></div>
        <p>I checked the logic of 1,200+ programming and analytics questions using AI-assisted reviews. Our quality checks took 10% less time.</p>
      </article>
      <article className="job">
        <div className="caption">Jul – Aug 2025</div>
        <div><h3>Anideaz Media</h3><i>Software Engineering Intern</i></div>
        <p>I automated internal reports and built them into the existing admin portal. The team spent 30% less time on manual processing.</p>
      </article>
    </>
  )
}

const disks = [
  { title: 'My toolkit', color: '#465f94', lines: ['Python, C++, SQL', 'PyTorch, Scikit-learn', 'FastAPI, Git, Docker'] },
  { title: 'Kodeks', color: '#d87845', lines: ['GitHub webhooks', 'Python + FastAPI', 'Call graph + Gemini'] },
  { title: 'Music Transformer', color: '#589080', lines: ['8 layers, 8 heads', 'Trained on TPU v2-8', 'Perplexity 6.26'] },
]

function DiskStack() {
  const [index, setIndex] = useState(0)
  const disk = disks[index]
  const next = (index + 1) % disks.length
  return (
    <div className="disks">
      <div className="disk-stack" style={{ '--next-disk': disks[next].color }} aria-live="polite" aria-atomic="true">
        <div className="disk" key={disk.title} style={{ background: disk.color }}>
          <div className="shutter" aria-hidden="true" />
          <div className="label">
            <h3>{disk.title}</h3>
            {disk.lines.map(line => <p key={line}>{line}</p>)}
          </div>
        </div>
      </div>
      <button className="swap" onClick={() => setIndex(next)}>
        <span>{index + 1} / {disks.length}</span> Swap disk ↻
      </button>
    </div>
  )
}

function About() {
  return (
    <div className="about-layout">
      <div>
        <Heading icon="about">About <em>me.</em></Heading>
        <p>I’m studying Information Technology and Engineering at Maharaja Agrasen Institute of Technology, class of 2027.</p>
        <p>Between projects, I practice competitive programming. I’ve solved over 400 problems on LeetCode, made the finals at HackMAIT 6.0, and was shortlisted for Amazon ML Summer School 2026.</p>
        <div className="links">
          <a href="https://leetcode.com/u/lakshinkhurana">LeetCode ↗</a>
          <a href="https://codeforces.com/profile/lakshinkhurana">Codeforces ↗</a>
        </div>
      </div>
      <DiskStack />
    </div>
  )
}

function Contact() {
  return (
    <div className="contact">
      <Heading icon="contact">Let’s <em>talk.</em></Heading>
      <a className="address" href={'mailto:' + email}>{email} ↗</a>
      <div className="links">
        <a href={github}>GitHub ↗</a>
        <a href="https://www.linkedin.com/in/lakshin-khurana-b610402a1/">LinkedIn ↗</a>
      </div>
    </div>
  )
}

export const sections = [
  { id: 'work', label: 'Work', Content: Work },
  { id: 'experience', label: 'Experience', Content: Experience },
  { id: 'about', label: 'About', Content: About },
  { id: 'contact', label: 'Contact', Content: Contact },
]
