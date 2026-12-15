import { memo, useEffect, useRef, useState } from 'react'
import './sequencer.css'

// bach_style.mid, notes 9–56. Each lasts 240 ticks at 480 ticks/beat, 120 BPM.
const notes = [
  88, 104, 101, 98, 91, 107, 98, 91,
  107, 103, 98, 91, 103, 98, 93, 86,
  105, 93, 81, 102, 98, 95, 79, 102,
  98, 95, 86, 105, 98, 93, 86, 105,
  93, 86, 110, 102, 98, 79, 103, 102,
  98, 79, 103, 96, 93, 77, 101, 94,
]
const step = 0.25
const duration = notes.length * step

function scheduleNotes(audio, start, offset) {
  notes.forEach((pitch, index) => {
    const end = start + (index + 1) * step - offset
    if (end <= start) return
    const at = Math.max(start, end - step)
    const voice = audio.createOscillator()
    const gain = audio.createGain()
    voice.type = 'triangle'
    voice.frequency.value = 440 * 2 ** ((pitch - 24 - 69) / 12)
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(0.13, Math.min(at + 0.009, end))
    gain.gain.exponentialRampToValueAtTime(0.0001, end)
    voice.connect(gain).connect(audio.destination)
    voice.start(at)
    voice.stop(end)
  })
}

const pitches = Array.from({ length: 37 }, (_, index) => 112 - index)
const blackKey = pitch => [1, 3, 6, 8, 10].includes(pitch % 12)
const noteColor = pitch =>
  pitch >= 103 ? '#ff694f' : pitch >= 97 ? '#4e86ff' : pitch >= 90 ? '#ffc738' : '#37bd85'

const PianoRoll = memo(function PianoRoll() {
  return (
    <g>
      <rect width="416" height="20" fill="#ebe8db" />
      <path d="M11 14V6l10-2v8M11 8l10-2" stroke="currentColor" strokeWidth="2" fill="none" />
      <ellipse cx="8.5" cy="14" rx="3.5" ry="2.5" />
      <ellipse cx="18.5" cy="12" rx="3.5" ry="2.5" />
      {pitches.map((pitch, row) => (
        <g key={pitch} transform={`translate(0 ${20 + row * 6})`}>
          {blackKey(pitch) && (
            <>
              <rect x="32" width="384" height="6" fill="#edeadd" />
              <rect width="19" height="6" fill="currentColor" />
            </>
          )}
          <path d="M32 0h384" stroke="currentColor" opacity=".14" />
          {blackKey(pitch) && <path d="M19 3h13" stroke="currentColor" />}
          {!blackKey(pitch) && !blackKey(pitch - 1) && <path d="M0 6h32" stroke="currentColor" />}
        </g>
      ))}
      {Array.from({ length: 24 }, (_, beat) => (
        <g key={beat} transform={`translate(${32 + beat * 16} 0)`}>
          <path d="M0 15v227" stroke="currentColor" opacity={beat % 4 ? '.19' : '.48'} />
          {beat % 4 === 0 && <text x="5" y="14" fontSize="13">{beat / 4 + 1}</text>}
        </g>
      ))}
      <path d="M32 0v242M0 20h416" stroke="currentColor" strokeWidth="1.5" />
      {notes.map((pitch, index) => (
        <rect key={index} x={32 + 8 * index} y={20 + 6 * (112 - pitch)}
          width="8" height="6" stroke="currentColor" fill={noteColor(pitch)} />
      ))}
    </g>
  )
})

function clock(seconds) {
  return `0:${String(Math.floor(seconds)).padStart(2, '0')}`
}

export default function Sequencer() {
  const player = useRef(null)
  const [session, setSession] = useState(null)
  const [time, setTime] = useState(0)
  const [error, setError] = useState(false)

  function togglePlayback() {
    if (session) {
      setSession(null)
      return
    }
    try {
      const audio = new AudioContext()
      const offset = time === duration ? 0 : time
      setError(false)
      setTime(offset)
      setSession({ audio, offset })
      audio.resume().catch(() => {
        setSession(null)
        setError(true)
      })
    } catch {
      setError(true)
    }
  }

  useEffect(() => {
    if (!session) return
    const { audio, offset } = session
    const start = audio.currentTime
    scheduleNotes(audio, start, offset)
    let frame
    function tick() {
      const elapsed = audio.currentTime - start + offset
      setTime(Math.min(elapsed, duration))
      if (elapsed < duration) frame = requestAnimationFrame(tick)
      else setSession(null)
    }
    tick()

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setSession(null)
    })
    observer.observe(player.current)
    function onVisibilityChange() {
      if (document.hidden) setSession(null)
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      cancelAnimationFrame(frame)
      audio.close()
    }
  }, [session])

  const action = session ? 'Pause' : time === duration ? 'Replay' : 'Play'
  return (
    <div ref={player} className="sequencer" role="group" aria-label="bach_style.mid excerpt, two octaves lower">
      <div className="sequencer-title">bach_style.mid</div>
      <svg className="sequencer-roll" viewBox="0 0 416 242" aria-hidden="true">
        <PianoRoll />
        <g className="sequencer-head" transform={`translate(${32 + 384 * time / duration} 0)`}>
          <path d="M0 15v227" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-5 6H5v8l-5 6-5-6Z" fill="currentColor" />
        </g>
      </svg>
      <div className="sequencer-controls">
        <button type="button" onClick={togglePlayback} aria-label={`${action} MIDI excerpt`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={session ? 'M2 1h4v14H2zM10 1h4v14h-4z' : 'M3 1v14l12-7z'} />
          </svg>
        </button>
        {error ? <span role="alert">Audio unavailable</span> : (
          <>
            <span role="timer">{clock(time)} / {clock(duration)}</span>
            <span className="sequencer-label">Excerpt<span>−2 oct</span></span>
          </>
        )}
      </div>
    </div>
  )
}
