import { useRef, useState } from 'react'
import Computer from './Computer'
import Icon from './Icon'
import { sections } from './Sections'
import './desktop.css'

function Reader({ close }) {
  const [index, setIndex] = useState(0)
  const pane = useRef(null)
  const { label, Content } = sections[index]

  function select(next) {
    setIndex(next)
    pane.current.scrollTop = 0
    pane.current.focus({ preventScroll: true })
  }

  return (
    <>
      <div className="menu-bar">
        <Icon name="mac" size={24} />
        <strong>Lakshin OS</strong>
        <button onClick={close}>Exit desktop ↙</button>
      </div>
      <div className="workspace">
        <nav aria-label="Desktop files">
          {sections.map(({ id, label }, i) => (
            <button key={id} aria-pressed={i === index} onClick={() => select(i)}>
              <Icon name={id} size={46} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="reader">
          <div className="title-bar">
            <button aria-label="Close desktop" onClick={close}>×</button>
            <strong>{label}.txt</strong>
          </div>
          <section ref={pane} tabIndex={-1} className="reader-page" aria-label={label}>
            <Content />
            <button className="next-file" onClick={() => select((index + 1) % sections.length)}>
              {sections[(index + 1) % sections.length].label} →
            </button>
          </section>
        </div>
      </div>
    </>
  )
}

export default function Desktop() {
  const machine = useRef(null)
  const dialog = useRef(null)
  const [open, setOpen] = useState(false)

  function enter() {
    const screen = machine.current.querySelector('.crt').getBoundingClientRect()
    const box = machine.current.getBoundingClientRect()
    const x = screen.left + screen.width / 2
    const y = screen.top + screen.height / 2
    setOpen(true)
    dialog.current.showModal()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Keep the CRT centered as the camera moves from the page into the screen.
    const zoom = Math.max(innerWidth / screen.width, innerHeight / screen.height) * 1.25
    machine.current.animate([
      { transform: 'none' },
      { transform: `translate(${innerWidth / 2 - x}px, ${innerHeight / 2 - y}px) scale(${zoom})` },
    ], { duration: 740, easing: 'cubic-bezier(.6,0,.25,1)' })
    machine.current.style.transformOrigin = `${x - box.left}px ${y - box.top}px`
    dialog.current.animate([
      { opacity: 0, transform: 'scale(.88)' },
      { opacity: 1, transform: 'scale(1)' },
    ], { delay: 390, duration: 340, fill: 'backwards', easing: 'ease-out' })
  }

  function close() {
    machine.current.getAnimations().forEach(animation => animation.cancel())
    dialog.current.close()
    setOpen(false)
  }

  return (
    <>
      <div className="machine" ref={machine}>
        <Computer message="Hi, I’m Lakshin. I’ve put my projects and notes on this desktop. Come on in!" />
        <button className="launch" aria-haspopup="dialog" aria-label="Explore portfolio in desktop mode" onClick={enter}>
          <span className="hint">
            Click to explore
            <svg width="84" height="58" viewBox="0 0 84 58" fill="none" aria-hidden="true">
              <path d="M80 4C78 35 39 55 5 39M20 35Q10 36 4 39L15 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>
      </div>
      <dialog ref={dialog} className="desktop" aria-label="Lakshin’s desktop" onCancel={close}>
        {open && <Reader close={close} />}
      </dialog>
    </>
  )
}
