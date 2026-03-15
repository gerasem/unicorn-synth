import { ref, reactive, watch } from 'vue'
import * as Tone from 'tone'
import { WebMidi } from 'webmidi'
import { hitPadByIndex, releasePadByIndex } from './useDrumPad'

export function useSynth() {
  // State
  const isStarted = ref(false)
  const midiConnected = ref(false)
  const activeNotes = reactive(new Set())
  
  // Audio Nodes
  let synth: Tone.PolySynth | null = null
  let reverb: Tone.Reverb | null = null
  
  // (Hidden/Deactivated DnB nodes)
  // let subSynth: Tone.PolySynth | null = null
  // let bitcrusher: Tone.BitCrusher | null = null
  // let wobble: Tone.AutoFilter | null = null
  // let distortion: Tone.Distortion | null = null
  // let delay: Tone.FeedbackDelay | null = null
  // let filter: Tone.Filter | null = null

  // Parameters
  const params = reactive({
    instrument: 'triangle' as 'sawtooth' | 'square' | 'sine' | 'triangle' | 'pwm',
    masterVolume: 0.8,
    // ... other params deactivated
  })

  // Initialize Audio Engine
  const startAudio = async () => {
    if (isStarted.value) return
    
    await Tone.start()
    
    // Simplified Magical FX Chain
    reverb = new Tone.Reverb(3).toDestination()
    reverb.wet.value = 0.5
    
    // Set initial volume
    Tone.Destination.volume.value = Tone.gainToDb(params.masterVolume)
    
    // Create Main Synth with a soft, magical envelope
    synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: params.instrument },
      envelope: {
        attack: 0.1,
        decay: 0.2,
        sustain: 0.4,
        release: 1.5 // long release for magical fading
      }
    }).connect(reverb)

    setupNotes()
    await setupMidi()
    
    isStarted.value = true
  }

  // React to param changes
  watch(() => params.instrument, (v) => {
    if (synth) synth.set({ oscillator: { type: v } })
  })

  watch(() => params.masterVolume, (v) => {
    Tone.Destination.volume.value = Tone.gainToDb(v)
  })

  // Watchers for unused params removed for clarity

  // Playback Control
  const playNote = (note: string, velocity = 0.8) => {
    if (!synth) return
    // Prevent double-triggering (fixes "2 sounds at once" from multi-channel MIDI)
    if (activeNotes.has(note)) return 
    
    activeNotes.add(note)
    synth.triggerAttack(note, Tone.now(), velocity)
  }

  const stopNote = (note: string) => {
    if (!synth) return
    activeNotes.delete(note)
    synth.triggerRelease(note, Tone.now())
  }

  // MIDI Setup
  const setupMidi = async () => {
    try {
      await WebMidi.enable()
      midiConnected.value = WebMidi.inputs.length > 0

      WebMidi.addListener('connected', () => {
        midiConnected.value = true
        attachMidiListeners()
      })

      WebMidi.addListener('disconnected', () => {
        midiConnected.value = WebMidi.inputs.length > 0
      })

      attachMidiListeners()
    } catch (err) {
      console.warn('WebMidi could not be enabled.', err)
    }
  }

  const attachMidiListeners = () => {
    WebMidi.inputs.forEach(input => {
      // Prevent duplicate listeners if this runs multiple times
      input.removeListener() 
      
      input.addListener('noteon', e => {
        const midiNote = e.note.number
        const channel = ((e.message as any).data?.[0] & 0x0F) + 1 || 1
        console.log('[MIDI noteon]', midiNote, 'ch:', channel)

        // Drum pads: typically sent on MIDI channel 10
        // Pad notes 48-63 map to pads 0-15
        if (channel === 10 && midiNote >= 48 && midiNote <= 63) {
          hitPadByIndex(midiNote - 48)
          return
        }

        // Regular piano keys: play note directly
        const noteName = Tone.Frequency(midiNote, "midi").toNote()
        playNote(noteName)
      })

      input.addListener('noteoff', e => {
        const midiNote = e.note.number
        const channel = ((e.message as any).data?.[0] & 0x0F) + 1 || 1

        // Ignore drum pad noteoff
        if (channel === 10 && midiNote >= 48 && midiNote <= 63) {
          releasePadByIndex(midiNote - 48)
          return
        }

        const noteName = Tone.Frequency(midiNote, "midi").toNote()
        stopNote(noteName)
      })

      input.addListener('controlchange', () => {
        // Feature deactivated for Unicorn Synth to keep UI simple for kids
        /*
        const val = e.value // 0 to 1
        if (e.controller.number === 73) { 
          // params.distortionAmount = val * 2 
        } else if (e.controller.number === 74) { 
          // params.filterCutoff = 100 + (val * 10000) 
        } else if (e.controller.number === 75) { 
          // params.delayMix = val
        } else if (e.controller.number === 76) {
          // params.reverbMix = val
        }
        */
      })
    })
  }

  // Keyboard mapping for testing without MIDI
  const setupNotes = () => {
     // A basic mapping for QWERTY to 2-Octave Piano notes
     const keyMap: Record<string, string> = {
       // Lower octave
       'z': 'C4', 's': 'C#4', 'x': 'D4', 'd': 'D#4', 'c': 'E4',
       'v': 'F4', 'g': 'F#4', 'b': 'G4', 'h': 'G#4', 'n': 'A4',
       'j': 'A#4', 'm': 'B4', ',': 'C5',
       // Upper octave
       'q': 'C5', '2': 'C#5', 'w': 'D5', '3': 'D#5', 'e': 'E5',
       'r': 'F5', '5': 'F#5', 't': 'G5', '6': 'G#5', 'y': 'A5',
       '7': 'A#5', 'u': 'B5', 'i': 'C6'
     }
     
     window.addEventListener('keydown', (e) => {
       if (e.repeat) return
       const note = keyMap[e.key.toLowerCase()]
       if (note) playNote(note)
     })

     window.addEventListener('keyup', (e) => {
       const note = keyMap[e.key.toLowerCase()]
       if (note) stopNote(note)
     })
  }

  return {
    isStarted,
    midiConnected,
    activeNotes,
    params,
    startAudio,
    playNote,
    stopNote
  }
}
