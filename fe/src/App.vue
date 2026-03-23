<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import AppButton from './components/AppButton.vue'
import AppCard from './components/AppCard.vue'
import type { Card } from './types/types'
import { createDeck, shuffle, suitColor, suitSymbol } from './utils/game'
import { playSnapSound } from './utils/sound'

const deck = ref<Card[]>(shuffle(createDeck()))
const previousCard = shallowRef<Card | null>(null)
const currentCard = shallowRef<Card | null>(null)
const snapSuitCount = shallowRef(0)
const snapValueCount = shallowRef(0)
const snapMessage = shallowRef('')
const snapKey = shallowRef(0)
const gameEnded = computed(() => deck.value.length === 0)

function drawCard() {
  if (deck.value.length === 0) return

  previousCard.value = currentCard.value
  currentCard.value = deck.value.pop()!

  snapMessage.value = ''
  if (previousCard.value && currentCard.value) {
    if (previousCard.value.suit === currentCard.value.suit) {
      snapSuitCount.value++
      snapMessage.value = 'SNAP SUIT!'
      snapKey.value++
    }
    if (previousCard.value.value === currentCard.value.value) {
      snapValueCount.value++
      snapMessage.value = 'SNAP VALUE!'
      snapKey.value++
      playSnapSound()
    }
  }
}

function resetGame() {
  deck.value = shuffle(createDeck())
  previousCard.value = null
  currentCard.value = null
  snapSuitCount.value = 0
  snapValueCount.value = 0
  snapMessage.value = ''
}
</script>

<template>
  <div class="game">
    <div class="status">
      <span v-if="snapMessage" :key="snapKey" class="snap">{{ snapMessage }}</span>
    </div>

    <div class="cards">
      <AppCard
        :value="previousCard?.value"
        :suit="suitSymbol(previousCard)"
        :color="suitColor(previousCard)"
        position="previous"
      />
      <AppCard
        :value="currentCard?.value"
        :suit="suitSymbol(currentCard)"
        :color="suitColor(currentCard)"
        position="current"
      />
    </div>

    <template v-if="!gameEnded">
      <span class="cards-remaining">Cards remaining: {{ deck.length }}</span>

      <AppButton @click="drawCard">Draw Card</AppButton>
    </template>
    <div v-else class="results">
      <p>Suit Matches: {{ snapSuitCount }}</p>
      <p>Value Matches: {{ snapValueCount }}</p>

      <AppButton @click="resetGame">Play Again</AppButton>
    </div>
  </div>
</template>

<style scoped>
.game {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 40px 20px;
  font-family: sans-serif;
}

.status {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 1.1rem;
  min-height: 25px;
}

.snap {
  font-weight: 700;
  font-size: 1.4rem;
  color: #e74c3c;
  animation: pulse 0.3s ease-in-out;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

.cards {
  display: flex;
  gap: 24px;
}

.results {
  text-align: center;
}

.results h2 {
  margin-bottom: 8px;
}

.results p {
  font-size: 1.1rem;
  margin: 4px 0;
}

.results button {
  margin-top: 1rem;
}
</style>
