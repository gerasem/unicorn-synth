<template>
  <div class="knob-container">
    <!-- Visual representation: The Knob -->
    <svg class="knob-svg" viewBox="0 0 100 100">
      <path class="track" :d="arcPath" />
      <path
        class="value-track"
        :d="arcPath"
        :style="{
          strokeDasharray: trackLength,
          strokeDashoffset: currentOffset,
          stroke: activeColor
        }"
      />
      <circle class="knob-body" cx="50" cy="50" r="35" />
      <circle class="knob-inner" cx="50" cy="50" r="30" />
      <g :transform="`rotate(${currentAngle}, 50, 50)`">
        <circle class="indicator" cx="50" cy="25" r="4" :fill="activeColor" />
      </g>
    </svg>

    <!-- Interactive control: Horizontal Slider -->
    <input 
      type="range" 
      class="slider" 
      :min="min" 
      :max="max" 
      :step="step" 
      v-model.number="internalValue"
      @input="emitValue"
      :style="{ '--accent': activeColor }"
    />

    <div class="knob-label">
      <span class="name">{{ label }}</span>
      <span class="value">{{ displayValue }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const props = defineProps({
  modelValue: { type: Number, required: true },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  label: { type: String, default: 'Param' },
  activeColor: { type: String, default: 'var(--primary-glow)' },
  step: { type: Number, default: 0.01 },
  formatValue: { type: Function, default: (val: number) => val.toFixed(2) }
})

const emit = defineEmits(['update:modelValue'])

const internalValue = ref(props.modelValue)

watch(() => props.modelValue, (newVal) => {
  internalValue.value = newVal
})

const emitValue = () => {
  emit('update:modelValue', internalValue.value)
}

const displayValue = computed(() => props.formatValue(internalValue.value))

// SVG Geometry calculations
const radius = 42
const startAngle = 225
const endAngle = 495
const angleRange = endAngle - startAngle

const polarToCartesian = (cx: number, cy: number, r: number, angleInDegrees: number) => {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  }
}

const describeArc = (x: number, y: number, r: number, startA: number, endA: number) => {
  const start = polarToCartesian(x, y, r, startA)
  const end = polarToCartesian(x, y, r, endA)
  const largeArcFlag = endA - startA <= 180 ? "0" : "1"
  return [
    "M", start.x, start.y, 
    "A", r, r, 0, largeArcFlag, 1, end.x, end.y
  ].join(" ")
}

const arcPath = computed(() => describeArc(50, 50, radius, startAngle, endAngle))

const trackLength = computed(() => 2 * Math.PI * radius * (angleRange / 360))

const currentProgress = computed(() => {
  return (internalValue.value - props.min) / (props.max - props.min)
})

const currentOffset = computed(() => {
  return trackLength.value * (1 - currentProgress.value)
})

const currentAngle = computed(() => {
  return startAngle + (currentProgress.value * angleRange)
})
</script>

<style scoped>
.knob-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 90px;
  gap: 8px;
}

.knob-svg {
  width: 100%;
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 0 8px rgba(0,0,0,0.5));
}

.track {
  fill: none;
  stroke: var(--knob-track);
  stroke-width: 6;
  stroke-linecap: round;
}

.value-track {
  fill: none;
  stroke-width: 6;
  stroke-linecap: round;
  transition: stroke 0.3s ease;
}

.knob-body {
  fill: var(--knob-bg);
  stroke: var(--panel-border);
  stroke-width: 1;
}

.knob-inner {
  fill: rgba(0,0,0,0.2);
}

.indicator {
  filter: drop-shadow(0 0 4px currentColor);
}

/* Slider styling */
.slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  background: var(--knob-track);
  border-radius: 2px;
  outline: none;
  margin-top: 4px;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
  cursor: pointer;
  box-shadow: 0 0 8px var(--accent);
  transition: transform 0.1s;
}

.slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}

.slider::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
  cursor: pointer;
  border: none;
  box-shadow: 0 0 8px var(--accent);
  transition: transform 0.1s;
}

.slider::-moz-range-thumb:hover {
  transform: scale(1.2);
}

.knob-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.name {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--text-muted);
  letter-spacing: 1px;
}

.value {
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--text-main);
  margin-top: 2px;
  font-family: monospace;
}
</style>
