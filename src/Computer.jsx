import { useEffect, useState } from 'react'
import './computer.css'

const icons = [
  ['System', 'icon-circle blue'],
  ['Disk A', 'icon-circle orange'],
  ['Trash', 'icon-circle'],
  ['Write', 'icon-circle'],
  ['Think', 'icon-circle'],
]

function Typewriter({ message }) {
  const [length, setLength] = useState(1)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer

    function type(count) {
      setLength(count)
      if (count < message.length) {
        timer = setTimeout(() => type(count + 1), 100 + Math.random() * 50)
      } else {
        timer = setTimeout(() => type(1), 3000)
      }
    }

    function restart() {
      clearTimeout(timer)
      if (motion.matches || message.length < 2) {
        setLength(message.length)
      } else {
        type(1)
      }
    }

    restart()
    motion.addEventListener('change', restart)
    return () => {
      clearTimeout(timer)
      motion.removeEventListener('change', restart)
    }
  }, [message])

  return (
    <div className="typing-container">
      <span className="typewriter">{message.slice(0, length)}</span>
      <span className="cursor" />
    </div>
  )
}

function Desktop({ message }) {
  return (
    <div className="crt-ui">
      <div className="sidebar">
        <div className="icon-list">
          {icons.map(([label, icon]) => (
            <div key={label}>
              <span className={icon} />
              {label}
            </div>
          ))}
        </div>
      </div>
      <div className="main-area">
        <div className="os-version">FigOS 1.0</div>
        <div className="window">
          <div className="window-header">
            <span>Untitled.txt</span>
            <span>[x]</span>
          </div>
          <Typewriter message={message} />
        </div>
      </div>
    </div>
  )
}

function FrontPanel({ message }) {
  return (
    <div className="face front">
      <div className="screen-inset">
        <div className="crt">
          <div className="crt-glow">
            <Desktop message={message} />
          </div>
        </div>
      </div>
      <div className="logo-badge" />
      <div className="floppy-slot" />
      <div className="sticker sticker-ball" />
      <div className="sticker sticker-star" />
      <div className="sticker sticker-text">
        MACHINE<br />INTELLIGENCE
      </div>
      <div className="grill">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="vent" key={index} />
        ))}
      </div>
    </div>
  )
}

const specialKeys = { 13: 'wide', 22: 'wide', 25: 'space' }

function Keyboard() {
  return (
    <div className="keyboard-assembly">
      <div className="kb-base">
        <div className="keys-grid">
          {Array.from({ length: 28 }, (_, index) => {
            const size = specialKeys[index + 1]
            return <div className={size ? `key ${size}` : 'key'} key={index} />
          })}
        </div>
      </div>
      <div className="kb-front" />
      <div className="kb-back" />
      <div className="kb-left" />
      <div className="kb-right" />
      <div className="kb-shadow" />
    </div>
  )
}

export default function Computer({ message }) {
  return (
    <div className="product-col" aria-hidden="true">
      <div className="scene">
        <div className="computer-unit">
          <FrontPanel message={message} />
          <div className="face back" />
          <div className="face left" />
          <div className="face right" />
          <div className="face top" />
          <div className="face bottom" />
          <Keyboard />
        </div>
      </div>
    </div>
  )
}
