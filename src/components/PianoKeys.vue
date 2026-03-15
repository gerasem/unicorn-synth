<template>
  <div class="piano-keys">
    <div class="keys-container">
      <template v-for="key in keys" :key="key.note">
        <!-- Natural keys (white) -->
        <div 
          v-if="!key.isSharp"
          class="key natural"
          :class="{ active: activeNotes.has(key.note) }"
          @mousedown="play(key.note)"
          @mouseup="stop(key.note)"
          @mouseleave="stop(key.note)"
        >
          <span class="label">{{ key.label }}</span>
        </div>
        
        <!-- Sharp keys (black) -->
        <div 
          v-else
          class="key sharp"
          :class="{ active: activeNotes.has(key.note) }"
          :style="{ 
            left: `calc((100% / ${totalNaturals}) * ${key.naturalIndex} - (100% / ${totalNaturals}) * 0.3)`,
            width: `calc((100% / ${totalNaturals}) * 0.6)`
          }"
          @mousedown="play(key.note)"
          @mouseup="stop(key.note)"
          @mouseleave="stop(key.note)"
        >
          <span class="label">{{ key.label }}</span>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  activeNotes: { type: Set, required: true }
})

const emit = defineEmits(['play', 'stop'])

const play = (note: string) => emit('play', note)
const stop = (note: string) => emit('stop', note)

interface PianoKey {
  note: string;
  isSharp: boolean;
  label: string;
  naturalIndex?: number;
}

const keys: PianoKey[] = []
let naturalIdx = 0
const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const labels = ['До', '', 'Ре', '', 'Ми', 'Фа', '', 'Соль', '', 'Ля', '', 'Си']

// Generate 61 keys (5 octaves starting from C2)
const NUM_KEYS = 61;
for (let i = 0; i < NUM_KEYS; i++) {
  const noteIdx = i % 12
  const octave = 2 + Math.floor(i / 12)
  const isSharp = notes[noteIdx].includes('#')
  
  if (isSharp) {
    keys.push({
      note: `${notes[noteIdx]}${octave}`,
      isSharp: true,
      label: '',
      naturalIndex: naturalIdx
    })
  } else {
    keys.push({
      note: `${notes[noteIdx]}${octave}`,
      isSharp: false,
      label: labels[noteIdx]
    })
    naturalIdx++
  }
}

const totalNaturals = naturalIdx;
</script>

<style scoped>
.piano-keys {
  width: 100%;
  margin-top: 20px;
  background: var(--panel-bg);
  padding: 16px;
  border-radius: 24px;
  border: 4px solid #fff;
  box-shadow: 0 8px 15px -5px rgba(236, 72, 153, 0.1);
}

.keys-container {
  display: flex;
  position: relative;
  height: 140px;
  width: 100%;
}

.key {
  position: relative;
  border-radius: 0 0 4px 4px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding-bottom: 8px;
  transition: background-color 0.1s;
  user-select: none;
}

.natural {
  flex: 1;
  background: #fff;
  border: 1px solid var(--panel-border);
  border-top: none;
  z-index: 1;
  border-radius: 0 0 12px 12px;
  box-shadow: 0 4px 6px -1px rgba(236,72,153,0.1);
}

.natural.active {
  background: #fdf2f8; /* Pink 50 */
  box-shadow: inset 0 0 15px rgba(236, 72, 153, 0.2);
  transform: translateY(2px);
}

.natural .label {
  color: var(--accent-pink);
  font-weight: 700;
  font-size: 0.5rem;
  margin-bottom: 4px;
  writing-mode: vertical-rl;
  text-orientation: mixed;
}

.sharp {
  position: absolute;
  top: 0;
  height: 60%;
  background: linear-gradient(135deg, #f472b6 0%, #ec4899 100%);
  border: 2px solid #fff;
  z-index: 2;
  box-shadow: 2px 4px 8px rgba(236,72,153,0.3);
  border-radius: 0 0 8px 8px;
}

.sharp.active {
  background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
  box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.5);
  transform: translateY(2px);
}

.sharp .label {
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  padding-bottom: 6px;
}

.key.active .label {
  color: var(--primary-glow);
  text-shadow: 0 0 8px #fff;
}
</style>
