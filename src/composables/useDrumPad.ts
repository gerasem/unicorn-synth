import { reactive } from 'vue'
import * as Tone from 'tone'

export interface DrumPad {
  emoji: string
  type: 'kick' | 'snare' | 'hihat' | 'tom' | 'clap' | 'cymbal' | 'perc'
  note?: string
}

// Singleton drum synths (shared between UI clicks and MIDI input)
let kickSynth: Tone.MembraneSynth | null = null
let snareSynth: Tone.NoiseSynth | null = null
let hihatClosed: Tone.NoiseSynth | null = null
let hihatOpen: Tone.NoiseSynth | null = null
let tomSynth: Tone.MembraneSynth | null = null
let clapSynth: Tone.NoiseSynth | null = null
let cymbalSynth: Tone.MetalSynth | null = null

function ensureSynths() {
  if (!kickSynth) {
    kickSynth = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 6,
      oscillator: { type: 'sine' },
      envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 1.4 }
    }).toDestination()
  }
  if (!snareSynth) {
    snareSynth = new Tone.NoiseSynth({
      noise: { type: 'pink' },
      envelope: { attack: 0.001, decay: 0.15, sustain: 0 }
    }).toDestination()
  }
  if (!hihatClosed) {
    hihatClosed = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.001, decay: 0.04, sustain: 0 }
    }).toDestination()
  }
  if (!hihatOpen) {
    hihatOpen = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.001, decay: 0.3, sustain: 0 }
    }).toDestination()
  }
  if (!tomSynth) {
    tomSynth = new Tone.MembraneSynth({
      pitchDecay: 0.08,
      octaves: 4,
      oscillator: { type: 'sine' },
      envelope: { attack: 0.001, decay: 0.25, sustain: 0, release: 0.3 }
    }).toDestination()
  }
  if (!clapSynth) {
    clapSynth = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.005, decay: 0.12, sustain: 0 }
    }).toDestination()
  }
  if (!cymbalSynth) {
    cymbalSynth = new Tone.MetalSynth({
      envelope: { attack: 0.001, decay: 1.0, release: 0.3 },
      harmonicity: 5.1,
      modulationIndex: 32,
      resonance: 4000,
      octaves: 1.5
    }).toDestination()
  }
}

// The 16 pads in order (index 0 = pad 1, index 15 = pad 16)
// Ordered so that the PHYSICAL top-left pad (p1) maps to the VISUAL top-left cell
// User's hardware: top row = p1-p4, bottom row = p13-p16
export const pads: DrumPad[] = [
  // Row 1 (top): Kicks & Snare
  { emoji: '🥁', type: 'kick', note: 'C1' },
  { emoji: '💥', type: 'kick', note: 'D1' },
  { emoji: '👋', type: 'snare' },
  { emoji: '👏', type: 'clap' },

  // Row 2: Toms
  { emoji: '🔴', type: 'tom', note: 'G2' },
  { emoji: '🟠', type: 'tom', note: 'E2' },
  { emoji: '🟡', type: 'tom', note: 'C2' },
  { emoji: '🟤', type: 'tom', note: 'A1' },

  // Row 3: Hi-hats & Cymbals
  { emoji: '🔔', type: 'hihat' },
  { emoji: '🛎️', type: 'cymbal' },
  { emoji: '✨', type: 'hihat' },
  { emoji: '💫', type: 'cymbal' },

  // Row 4 (bottom): Percussion & FX
  { emoji: '🪇', type: 'perc', note: 'C3' },
  { emoji: '🎵', type: 'perc', note: 'E3' },
  { emoji: '🪘', type: 'perc', note: 'G3' },
  { emoji: '🎶', type: 'perc', note: 'C4' },
]

// Reactive state for visual feedback
export const activePads = reactive(new Set<number>())

/** Trigger the drum pad at a given index (0-15) */
export function hitPadByIndex(index: number) {
  if (index < 0 || index >= pads.length) return
  activePads.add(index)
  hitPad(pads[index])
  
  // For mouse clicks, we'll auto-release after a short time
  // MIDI will use releasePadByIndex explicitly
  setTimeout(() => {
    activePads.delete(index)
  }, 150)
}

/** Stop the drum pad highlight at a given index */
export function releasePadByIndex(index: number) {
  activePads.delete(index)
}

/** Trigger a specific drum pad */
export function hitPad(pad: DrumPad) {
  ensureSynths()
  const time = Tone.now()

  switch (pad.type) {
    case 'kick':
      kickSynth!.triggerAttackRelease(pad.note || 'C1', '8n', time)
      break
    case 'snare':
      snareSynth!.triggerAttackRelease('16n', time)
      break
    case 'clap':
      clapSynth!.triggerAttackRelease('16n', time)
      break
    case 'hihat':
      hihatClosed!.triggerAttackRelease('32n', time)
      break
    case 'tom':
      tomSynth!.triggerAttackRelease(pad.note || 'C2', '8n', time)
      break
    case 'cymbal':
      cymbalSynth!.triggerAttackRelease('8n', time)
      break
    case 'perc':
      tomSynth!.triggerAttackRelease(pad.note || 'C3', '16n', time)
      break
  }
}
