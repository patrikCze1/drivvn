<script lang="ts" setup>
import { ref, watch } from 'vue'

const props = defineProps<{
  value?: string
  suit?: string
  color?: string
  position?: 'previous' | 'current'
}>()

const animating = ref(false)

watch(
  () => props.value,
  (newVal, oldVal) => {
    if (newVal && newVal !== oldVal) {
      animating.value = false
      void document.body.offsetHeight
      animating.value = true
    }
  },
)
</script>

<template>
  <div
    class="card"
    :class="{
      empty: !value,
      'card-flip': animating && position === 'current',
      'card-slide': animating && position === 'previous',
    }"
    @animationend="animating = false"
  >
    <template v-if="value">
      <div class="card-corner top-left">
        <span class="card-value" :style="{ color }">{{ value }}</span>
        <span class="card-suit" :style="{ color }">{{ suit }}</span>
      </div>
      <div class="card-center" :style="{ color }">{{ suit }}</div>
      <div class="card-corner bottom-right">
        <span class="card-value" :style="{ color }">{{ value }}</span>
        <span class="card-suit" :style="{ color }">{{ suit }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.card {
  width: 120px;
  height: 170px;
  background: white;
  border: 2px solid #ccc;
  border-radius: 10px;
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.15);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.card.empty {
  border: 2px dashed #ccc;
  box-shadow: none;
  background: #f9f9f9;
}

.card-flip {
  animation: flip 0.4s ease-out;
}

@keyframes flip {
  0% {
    transform: rotateY(90deg) scale(0.9);
    opacity: 0;
  }
  50% {
    transform: rotateY(-10deg) scale(1.02);
    opacity: 1;
  }
  100% {
    transform: rotateY(0deg) scale(1);
  }
}

.card-slide {
  animation: slide 0.3s ease-out;
}

@keyframes slide {
  0% {
    transform: translateX(144px);
    opacity: 0.6;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

.card-corner {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
}

.top-left {
  top: 8px;
  left: 8px;
}

.bottom-right {
  bottom: 8px;
  right: 8px;
  transform: rotate(180deg);
}

.card-value {
  font-size: 1.1rem;
  font-weight: 700;
}

.card-suit {
  font-size: 0.9rem;
}

.card-center {
  font-size: 2.5rem;
}
</style>
