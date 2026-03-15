<template>
  <div class="instrument-select">
    <div class="header">
      <h3>Choose your magical instrument!</h3>
    </div>
    <div class="options">
      <button 
        v-for="inst in instruments" 
        :key="inst.value"
        class="inst-btn"
        :class="{ active: modelValue === inst.value }"
        @click="$emit('update:modelValue', inst.value)"
      >
        <span class="icon">{{ inst.icon }}</span>
        <span class="name">{{ inst.label }}</span>
        <div class="active-indicator" v-if="modelValue === inst.value">⭐</div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  modelValue: { type: String, required: true }
})
defineEmits(['update:modelValue'])

const instruments = [
  { value: 'triangle', label: 'Magic Piano', icon: '🎹' },
  { value: 'sine', label: 'Fairy Flute', icon: '🧚' },
  { value: 'pwm', label: 'Starlight Synth', icon: '🌟' },
  { value: 'square', label: 'Music Box', icon: '🎵' }
]
</script>

<style scoped>
.instrument-select {
  text-align: center;
}

.header h3 {
  font-size: 1.2rem;
  color: var(--text-main);
  margin-bottom: 20px;
  font-weight: 700;
}

.options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.inst-btn {
  background: #fff;
  border: 4px solid var(--panel-border);
  color: var(--text-main);
  padding: 16px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 4px 6px -1px rgba(236,72,153,0.1);
}

.inst-btn:hover {
  transform: translateY(-3px) scale(1.05);
  border-color: var(--accent-pink);
  box-shadow: 0 8px 12px -2px rgba(236,72,153,0.2);
}

.inst-btn.active {
  background: var(--bg-color);
  border-color: var(--primary-glow);
  transform: scale(1.05);
  box-shadow: 0 0 15px rgba(236,72,153,0.3);
}

.icon {
  font-size: 2.5rem;
}

.name {
  font-weight: 700;
  font-size: 1.1rem;
}

.active-indicator {
  position: absolute;
  top: -10px;
  right: -10px;
  font-size: 1.5rem;
  animation: pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes pop {
  0% { transform: scale(0) rotate(-20deg); }
  100% { transform: scale(1) rotate(15deg); }
}

@media (max-width: 600px) {
  .options {
    grid-template-columns: 1fr;
  }
}
</style>
