// Sound effects, made in the browser with Web Audio. There are no audio files.
//
// Browsers only allow sound after the visitor has clicked, tapped or pressed a key,
// so nothing plays before that. The speaker button in the header turns sound off, and the
// choice is remembered.

export type SoundName =
  | 'tick' // a link or row is hovered
  | 'pop' // a card springs open
  | 'scratch' // a bar or a pen stroke
  | 'wobble' // fidgeting letters
  | 'blip' // one step of the email scramble
  | 'thump' // one heartbeat
  | 'toggle' // the theme or sound switch
  | 'open' // something opens
  | 'copy' // copied

type PlayOptions = { pitch?: number; volume?: number }

const STORAGE_KEY = 'sound'
const CHANGE_EVENT = 'soundchange'
const MASTER_VOLUME = 0.55

let context: AudioContext | null = null
let master: GainNode | null = null

export function isSoundOn() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

export function setSoundOn(on: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export function onSoundChange(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback)
  return () => window.removeEventListener(CHANGE_EVENT, callback)
}

// Call from a click, tap or key press. Creates the audio context and resumes it immediately
// so the very first interaction works without needing a second click.
export function unlockSound() {
  if (!context) {
    const AudioCtor =
      window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return
    context = new AudioCtor()
    master = context.createGain()
    master.gain.value = MASTER_VOLUME
    master.connect(context.destination)
  }
  if (context.state === 'suspended') {
    void context.resume().catch(() => undefined)
  }
}

type Voice = (audio: AudioContext, out: AudioNode, start: number, pitch: number) => void

// A tone that glides from one pitch to another and fades out.
function tone(
  audio: AudioContext,
  out: AudioNode,
  start: number,
  { from, to = from, length, level, type = 'sine' }: {
    from: number
    to?: number
    length: number
    level: number
    type?: OscillatorType
  },
) {
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(from, start)
  oscillator.frequency.exponentialRampToValueAtTime(to, start + length)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(level, start + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  oscillator.connect(gain).connect(out)
  oscillator.start(start)
  oscillator.stop(start + length + 0.02)
}

// A short burst of filtered noise.
function noise(
  audio: AudioContext,
  out: AudioNode,
  start: number,
  { from, to, length, level }: { from: number; to: number; length: number; level: number },
) {
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * length), audio.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  const source = audio.createBufferSource()
  const filter = audio.createBiquadFilter()
  const gain = audio.createGain()
  source.buffer = buffer
  filter.type = 'bandpass'
  filter.Q.value = 1.4
  filter.frequency.setValueAtTime(from, start)
  filter.frequency.exponentialRampToValueAtTime(to, start + length)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(level, start + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  source.connect(filter).connect(gain).connect(out)
  source.start(start)
}

const VOICES: Record<SoundName, Voice> = {
  tick: (audio, out, start, pitch) =>
    tone(audio, out, start, { from: 1900 * pitch, to: 1300 * pitch, length: 0.035, level: 0.05, type: 'triangle' }),
  pop: (audio, out, start, pitch) =>
    tone(audio, out, start, { from: 300 * pitch, to: 720 * pitch, length: 0.11, level: 0.14 }),
  scratch: (audio, out, start, pitch) =>
    noise(audio, out, start, { from: 900 * pitch, to: 3200 * pitch, length: 0.09, level: 0.09 }),
  wobble: (audio, out, start, pitch) => {
    for (let i = 0; i < 5; i++) {
      const up = i % 2 === 0
      tone(audio, out, start + i * 0.045, {
        from: (up ? 520 : 640) * pitch,
        to: (up ? 640 : 520) * pitch,
        length: 0.05,
        level: 0.05,
        type: 'triangle',
      })
    }
  },
  blip: (audio, out, start, pitch) =>
    tone(audio, out, start, { from: 2400 * pitch, to: 2000 * pitch, length: 0.02, level: 0.025, type: 'square' }),
  thump: (audio, out, start, pitch) =>
    tone(audio, out, start, { from: 95 * pitch, to: 42 * pitch, length: 0.16, level: 0.5 }),
  toggle: (audio, out, start, pitch) => {
    tone(audio, out, start, { from: 420 * pitch, to: 300 * pitch, length: 0.05, level: 0.12, type: 'triangle' })
    tone(audio, out, start + 0.055, { from: 760 * pitch, to: 620 * pitch, length: 0.06, level: 0.1, type: 'triangle' })
  },
  open: (audio, out, start, pitch) => {
    noise(audio, out, start, { from: 500 * pitch, to: 2400 * pitch, length: 0.12, level: 0.05 })
    tone(audio, out, start, { from: 260 * pitch, to: 520 * pitch, length: 0.12, level: 0.08 })
  },
  copy: (audio, out, start, pitch) => {
    tone(audio, out, start, { from: 880 * pitch, length: 0.07, level: 0.1 })
    tone(audio, out, start + 0.075, { from: 1320 * pitch, length: 0.11, level: 0.1 })
  },
}

function triggerVoice(name: SoundName, { pitch = 1, volume = 1 }: PlayOptions) {
  if (!context || !master || context.state !== 'running' || !isSoundOn()) return
  let out: AudioNode = master
  if (volume !== 1) {
    const gain = context.createGain()
    gain.gain.value = volume
    gain.connect(master)
    out = gain
  }
  VOICES[name](context, out, context.currentTime + 0.005, pitch)
}

export function play(name: SoundName, options: PlayOptions = {}) {
  if (!isSoundOn()) return
  if (!context && navigator.userActivation?.hasBeenActive) {
    unlockSound()
  }
  if (!context || !master) return
  if (context.state === 'running') {
    triggerVoice(name, options)
    return
  }
  if (context.state === 'suspended') {
    const requestedAt = performance.now()
    void context
      .resume()
      .then(() => {
        if (performance.now() - requestedAt < 250) {
          triggerVoice(name, options)
        }
      })
      .catch(() => undefined)
  }
}
