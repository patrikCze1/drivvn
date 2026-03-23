<template>
  <button class="draw-btn">
    <slot></slot>
  </button>
</template>

<style scoped>
.draw-btn {
  padding: 12px 32px;
  font-size: 1.2rem;
  font-weight: 600;
  background: #2c3e50;
  color: white;
  border: none;
  border-bottom: 4px solid #1a252f;
  border-radius: 8px;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.1s,
    border-bottom-width 0;
}

.draw-btn:hover {
  background: #1a252f;
  border-bottom-color: #0f1a22;
}

.draw-btn:active {
  transform: translateY(3px);
  border-bottom-width: 1px;
  background: #0f1a22;
}

.draw-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
