<script setup lang="ts">
import { computed, onMounted, shallowRef, watch } from 'vue'
import AppButton from './components/AppButton.vue'
import AppCard from './components/AppCard.vue'
import type { Card } from './types/types'
import { useDeck } from './composables/useDeck'
import { suitColor, suitSymbol } from './utils/game'
import { playSnapSound } from './utils/sound'
import { loadGameState, saveGameState, clearGameState } from './utils/storage'

const { deckId, remaining, loading, error: deckError, initDeck, draw, reset: resetDeck } = useDeck()

const saved = loadGameState()
const previousCard = shallowRef<Card | null>(saved?.previousCard ?? null)
const currentCard = shallowRef<Card | null>(saved?.currentCard ?? null)
const snapSuitCount = shallowRef(saved?.snapSuitCount ?? 0)
const snapValueCount = shallowRef(saved?.snapValueCount ?? 0)
const snapMessage = shallowRef(getInitialSnapMessage())
const snapKey = shallowRef(0)
const gameEnded = computed(() => deckId.value !== '' && remaining.value === 0)

watch([previousCard, currentCard, snapSuitCount, snapValueCount], () => {
  saveGameState({
    previousCard: previousCard.value,
    currentCard: currentCard.value,
    snapSuitCount: snapSuitCount.value,
    snapValueCount: snapValueCount.value,
  })
})

onMounted(() => {
  if (!deckId.value) {
    initDeck()
  }
})

async function drawCard() {
  previousCard.value = currentCard.value
  snapMessage.value = ''
  const card = await draw()
  if (!card) return

  currentCard.value = card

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

function getInitialSnapMessage() {
  if (!saved) return ''
  if (saved?.currentCard?.value === saved?.previousCard?.value) return 'SNAP VALUE!'
  if (saved?.currentCard?.suit === saved?.previousCard?.suit) return 'SNAP SUIT!'
}

async function resetGame() {
  await resetDeck()
  clearGameState()
  previousCard.value = null
  currentCard.value = null
  snapSuitCount.value = 0
  snapValueCount.value = 0
  snapMessage.value = ''
}

async function handleClick() {
  if (!deckId.value) {
    await initDeck()
  } else {
    await drawCard()
  }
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
      <span class="cards-remaining">Cards remaining: {{ remaining }}</span>

      <AppButton :disabled="loading" @click="handleClick">Draw Card</AppButton>
    </template>
    <div v-else class="results">
      <p>Suit Matches: {{ snapSuitCount }}</p>
      <p>Value Matches: {{ snapValueCount }}</p>

      <AppButton @click="resetGame">Play Again</AppButton>
    </div>

    <p v-if="deckError" class="error">
      {{ deckError === true ? 'Something went wrong' : deckError }}
    </p>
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

.error {
  background: #fdecea;
  color: #b71c1c;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 0.95rem;
  font-weight: 500;
}
</style>
