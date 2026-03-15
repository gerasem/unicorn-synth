<template>
  <div class="status-indicator">
    <div class="dot" :class="{ connected: connected }"></div>
    <span class="text">{{ connected ? 'MIDI Connected' : 'Waiting for MIDI...' }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps({
  connected: { type: Boolean, required: true }
})
</script>

<style scoped>
.status-indicator {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #fff;
  border-radius: 30px;
  border: 4px solid var(--panel-border);
  box-shadow: 0 4px 6px -1px rgba(236,72,153,0.1);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fb7185; /* Rose for inactive */
  box-shadow: 0 0 5px #fb7185;
  transition: all 0.3s;
}

.dot.connected {
  background: #fbbf24; /* Magic Gold for active */
  box-shadow: 0 0 12px #fbbf24;
}

.text {
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--text-main);
}
</style>
