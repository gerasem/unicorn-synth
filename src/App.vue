<template>
  <div class="app-wrapper">
    <!-- Overlay before Start to comply with Browser Audio Context rules -->
    <div v-if="!isStarted" class="start-overlay glass-panel">
      <div class="mascot">🦄</div>
      <h1>Magic Synth</h1>
      <p>Ask a grown-up to turn up the volume, then press play!</p>
      <button class="start-btn" @click="startAudio">Play Music 🎶</button>
    </div>

    <!-- Main Synth Interface -->
    <div v-else class="synth-interface glass-panel">
      
      <header class="synth-header">
        <div class="logo">
          <span class="pulse">🪄</span>
          <h1>UNICORN SYNTH</h1>
        </div>
        <ConnectionStatus :connected="midiConnected" />
      </header>

      <div class="synth-body">
        
        <!-- Left Column: Magic Pad -->
        <section class="module pad-module">
          <div class="header">
            <h3>Magic Drums 🪄</h3>
          </div>
          <MagicPad />
        </section>

        <!-- Center Column: Oscillator / Source -->
        <section class="module source-module">
          <InstrumentSelect v-model="params.instrument" />
        </section>

        <!-- Right Column: Settings -->
        <section class="module settings-module">
          <div class="header">
            <h3>Settings 🎛️</h3>
          </div>
          <div class="settings-content">
            <Knob 
              v-model="params.masterVolume"
              label="Volume"
              :min="0"
              :max="1"
              :step="0.01"
              activeColor="#ec4899"
              :formatValue="(v: number) => Math.round(v * 100) + '%'"
            />
          </div>
        </section>

      </div>

      <!-- On-Screen Keyboard -->
      <PianoKeys 
        :activeNotes="activeNotes"
        @play="playNote"
        @stop="stopNote"
      />

    </div>
  </div>
</template>

<script setup lang="ts">
import { useSynth } from './composables/useSynth'
import ConnectionStatus from './components/ConnectionStatus.vue'
import InstrumentSelect from './components/InstrumentSelect.vue'
import PianoKeys from './components/PianoKeys.vue'
import Knob from './components/Knob.vue'
import MagicPad from './components/MagicPad.vue'

const { 
  isStarted, 
  midiConnected, 
  activeNotes, 
  params, 
  startAudio,
  playNote,
  stopNote
} = useSynth()

</script>

<style scoped>
.app-wrapper {
  width: 100vw;
  min-height: 100vh;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

/* Start Overlay */
.start-overlay {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 40px;
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
}

.mascot {
  font-size: 5rem;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
  100% { transform: translateY(0px) rotate(0deg); }
}

.start-overlay h1 {
  font-size: 3rem;
  margin-bottom: 16px;
  color: #db2777;
  text-shadow: 2px 2px 0px #fff;
}

.start-overlay p {
  color: var(--text-main);
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 32px;
}

.start-btn {
  background: linear-gradient(135deg, #f472b6 0%, #c084fc 100%);
  color: white;
  font-weight: 700;
  font-size: 1.5rem;
  padding: 20px 40px;
  border-radius: 40px;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 10px 20px -5px rgba(192, 132, 252, 0.5);
  border: 4px solid #fff;
}

.start-btn:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 25px -5px rgba(192, 132, 252, 0.6);
}

/* Main Synth Interface */
.synth-interface {
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}

.synth-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 4px dashed var(--panel-border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo h1 {
  font-weight: 800;
  font-size: 1.8rem;
  color: #db2777;
  text-shadow: 2px 2px 0px #fff;
}

.pulse {
  font-size: 2rem;
  animation: float 2s infinite ease-in-out;
}

.synth-body {
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  gap: 20px;
  flex: 1;
}

.module {
  background: rgba(255,255,255,0.7);
  border: 4px solid #fff;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 8px 15px -5px rgba(236, 72, 153, 0.1);
  display: flex;
  flex-direction: column;
}

.pad-module {
  flex: 1.5;
  align-items: center;
}

.pad-module .header h3 {
  font-size: 1.2rem;
  color: var(--text-main);
  margin-bottom: 20px;
  font-weight: 700;
  text-align: center;
}

.source-module {
  flex: 2;
  justify-content: center;
}

.settings-module {
  flex: 1;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.settings-module .header h3 {
  font-size: 1.2rem;
  color: var(--text-main);
  margin-bottom: 20px;
  font-weight: 700;
}

@media (max-width: 768px) {
  .synth-header {
    flex-direction: column;
    gap: 15px;
  }
}
</style>
