import { useEffect, useRef, useState } from 'react'
import Computer from './Computer'
import Icon from './Icon'
import { sections } from './Sections'
import './desktop.css'

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  const time = now.toTimeString().slice(0, 5)
  return <time dateTime={time} title="Your local time">{time}</time>
}

function Reader({ close }) {
  const [index, setIndex] = useState(0)
  const pane = useRef(null)
  const { label, Content } = sections[index]

  useEffect(() => {
    pane.current.scrollTop = 0
    pane.current.focus({ preventScroll: true })
  }, [index])

  return (
    <>
      <div className="menu-bar">
        <Icon name="mac" size={24} />
        <strong>Lakshin OS</strong>
        <Clock />
        <button onClick={close}>Exit desktop ↙</button>
      </div>
      <div className="workspace">
        <nav aria-label="Desktop files">
          {sections.map(({ id, label }, i) => (
            <button key={id} aria-pressed={i === index} onClick={() => setIndex(i)}>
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
            <button className="next-file" onClick={() => setIndex((index + 1) % sections.length)}>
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
  const transition = useRef([])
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
    machine.current.style.transformOrigin = `${x - box.left}px ${y - box.top}px`
    const camera = machine.current.animate([
      { transform: 'none' },
      { transform: `translate(${innerWidth / 2 - x}px, ${innerHeight / 2 - y}px) scale(${zoom})` },
    ], { duration: 740, easing: 'cubic-bezier(.6,0,.25,1)' })
    const fade = dialog.current.animate([
      { opacity: 0, transform: 'scale(.88)' },
      { opacity: 0, transform: 'scale(.88)', offset: 0.53, easing: 'ease-out' },
      { opacity: 1, transform: 'scale(1)' },
    ], 740)
    transition.current = [camera, fade]
  }

  function close() {
    transition.current.forEach(animation => animation.cancel())
    transition.current = []
    dialog.current.close()
    setOpen(false)
  }

  function exit() {
    const [camera] = transition.current
    if (!camera || matchMedia('(prefers-reduced-motion: reduce)').matches) return close()
    camera.onfinish = close
    transition.current.forEach(animation => animation.updatePlaybackRate(-1.4))
    transition.current.forEach(animation => animation.play())
  }

  return (
    <>
      <div className="machine" ref={machine}>
        <Computer message="Hi, I’m Lakshin. I’ve put my projects and notes on this desktop. Come on in!" />
        <button className="launch" aria-haspopup="dialog" aria-description="Open the portfolio in desktop mode" onClick={enter}>
          <span className="hint">
            <svg className="pointer" viewBox="0 0 16 18" aria-hidden="true">
              <path fill="white" stroke="currentColor" strokeWidth="1.3" d="M2 1v13h1v-1h1v-1h1v-1h1v2h1v2h1v2h3v-2h-1v-2H9v-2H8v-1h5V9h-1V8h-1V7h-1V6H9V5H8V4H7V3H6V2H5V1Z"/>
            </svg>
            <span className="click-label">Click the PC</span>
            <span className="tap-label">Tap the PC</span>
            <svg className="hint-arrow" viewBox="0 0 100 72" fill="none" aria-hidden="true">
              <path d="M94 4C92 34 62 68 6 56M24 43Q15 49 5 56L21 68" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>
      </div>
      <dialog ref={dialog} className="desktop" aria-label="Lakshin’s desktop" onCancel={close}>
        {open && <Reader close={exit} />}
      </dialog>
    </>
  )
}
