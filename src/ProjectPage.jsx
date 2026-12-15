import Icon from './Icon'
import { ReviewExample } from './Sections'
import Sequencer from './Sequencer'
import './project.css'

const github = 'https://github.com/lakshinkhurana'

const projects = {
  kodeks: {
    name: 'Kodeks',
    heading: <>How Kodeks reviews <em>code across files</em></>,
    introduction: 'A pull request changes one line in a price helper. An unchanged checkout file breaks as a result. I built Kodeks to follow that connection during a GitHub review.',
    stageClass: 'diff-stage',
    Example: ReviewExample,
    caption: 'Illustrative review of a price helper and its caller.',
    Body: KodeksStory,
  },
  'music-transformer': {
    name: 'Music Transformer',
    heading: <>Why predicting padding made my <em>music model look accurate</em></>,
    introduction: 'I trained a Transformer on Bach chorales to predict the next pitch. An early run scored well because the model learned to predict the padding I added to make sequences the same length.',
    stageClass: 'music-stage',
    Example: Sequencer,
    caption: 'Notes 9–56 from the generated MIDI, played at the original tempo and transposed down two octaves.',
    Body: MusicStory,
  },
}

function KodeksStory() {
  return (
    <>
      <section>
        <h2>Follow the caller</h2>
        <p>In this example, <code>price(cents)</code> used to return a number. The new line returns a string formatted as dollars. In <code>checkout.py</code>, <code>total += price(cents)</code> still tries to add the result to a numeric total. Python raises a <code>TypeError</code> when it reaches that line.</p>
        <p>Kodeks parses Python source into syntax trees and records which functions call each other. For a pull request, it includes relevant callers from that graph alongside the diff in the prompt to Gemini. Here, the caller provides the reason to keep the return value numeric and format the price for display later.</p>
      </section>
      <section>
        <h2>Check where the comment belongs</h2>
        <p>Gemini returns a suggested file and line for each comment. Kodeks reads the new-file line number from each diff hunk and records the lines added on that side. An inline comment has to match one of those file-and-line pairs.</p>
        <p>The new <code>return</code> line in <code>prices.py</code> is a valid anchor. The unchanged line in <code>checkout.py</code> can explain the bug in the review text. The line check determines where a comment can be posted, while the caller gives the reviewer evidence for the finding.</p>
        <div className="links">
          <a href={github + '/kodeks/blob/main/core/diff_parser.py'}>Read the line validator ↗</a>
        </div>
      </section>
    </>
  )
}

function MusicStory() {
  return (
    <>
      <section>
        <h2>Count predictions on real pitches</h2>
        <p>Chorales have different lengths, so I padded shorter sequences to train them together in a batch. Every extra slot became another chance to get the same answer right. A model that repeatedly predicted the padding token could score well without learning which pitch came next.</p>
        <p>I set <code>ignore_index=PAD_IDX</code> on the cross-entropy loss. Predictions at padded positions stopped counting toward training and evaluation loss. The notebook’s accuracy calculation still includes those positions, so I use loss and perplexity here.</p>
        <dl className="case-results" aria-label="Held-out evaluation">
          <div><dt>Evaluation loss</dt><dd>1.835</dd></div>
          <div><dt>Perplexity</dt><dd>6.26</dd></div>
        </dl>
        <p>Perplexity is the exponential of the reported loss. Both numbers describe how much probability the model assigns to the actual next pitches in held-out sequences.</p>
      </section>
      <section>
        <h2>Listen to the generated notes</h2>
        <p>At generation time, I start with C4, E4, and G4 in the notebook. The model samples a pitch from its most likely predictions, then feeds that pitch back in when predicting the next one. The piano roll plays a 12-second excerpt from the generated file.</p>
        <div className="links">
          <a href={github + '/music-transformer/blob/main/music_transformer.ipynb'}>Training notebook ↗</a>
          <a href={github + '/music-transformer/blob/main/bach_style.mid'}>Original MIDI ↗</a>
        </div>
      </section>
    </>
  )
}

export default function ProjectPage({ slug }) {
  const { name, heading, introduction, stageClass, Example, caption, Body } = projects[slug]

  return (
    <div className="case-study" id="top">
      <header className="masthead wrap">
        <a className="brand" href="/" aria-label="Lakshin Khurana, home">
          <Icon name="mac" size={38} /> <i>LK.</i>
        </a>
        <nav aria-label="Portfolio">
          <a href="/#work"><span aria-hidden="true">← </span>Selected work</a>
        </nav>
      </header>
      <main className="wrap">
        <article>
          <header className="case-hero">
            <div className="case-intro">
              <div className="case-project caption"><Icon name="work" size={24} />{name}</div>
              <h1>{heading}</h1>
              <p>{introduction}</p>
              <div className="case-byline">
                <span>By <a href="/">Lakshin Khurana</a></span>
                <a href={github + '/' + slug}>Source code ↗</a>
              </div>
            </div>
            <figure className="case-example">
              <div className={'stage ' + stageClass}><Example /></div>
              <figcaption>{caption}</figcaption>
            </figure>
          </header>
          <div className="case-body"><Body /></div>
        </article>
      </main>
      <footer className="wrap">
        <a href="/#work"><span aria-hidden="true">← </span>Selected work</a>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  )
}
