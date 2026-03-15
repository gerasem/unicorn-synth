<template>
  <div class="magic-pad">
    <div class="pad-grid">
      <button 
        v-for="(pad, index) in pads" 
        :key="index"
        class="pad-btn"
        :class="{ active: activePads.has(index) }"
        @mousedown="hitPad(pad)"
        @touchstart.prevent="hitPad(pad)"
      >
        <span class="emoji">{{ pad.emoji }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { pads, hitPad, activePads } from '../composables/useDrumPad'
</script>

<style scoped>
.magic-pad {
  width: 100%;
  aspect-ratio: 1 / 1;
  max-width: 300px;
}

.pad-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 10px;
  width: 100%;
  height: 100%;
}

.pad-btn {
  background: #fff;
  border: 4px solid var(--panel-border);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  cursor: pointer;
  transition: all 0.1s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 4px 6px -1px rgba(236,72,153,0.1), inset 0 -4px 0 var(--panel-border);
}

.pad-btn:active, .pad-btn.active {
  transform: translateY(4px) scale(0.95);
  box-shadow: 0 0px 2px rgba(236,72,153,0.1), inset 0 0px 0 var(--panel-border);
  border-color: var(--primary-glow);
  background: #fdf2f8;
}

.emoji {
  pointer-events: none;
}
</style>
