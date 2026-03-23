import type { Card } from '@/types/types'

const DECK_KEY = 'snap-deck'
const GAME_KEY = 'snap-game'

export interface DeckState {
  deckId: string
  remaining: number
}

export interface GameState {
  previousCard: Card | null
  currentCard: Card | null
  snapSuitCount: number
  snapValueCount: number
}

function load<T>(key: string): T | null {
  const raw = localStorage.getItem(key)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function loadDeckState(): DeckState | null {
  return load<DeckState>(DECK_KEY)
}

export function saveDeckState(state: DeckState) {
  localStorage.setItem(DECK_KEY, JSON.stringify(state))
}

export function clearDeckState() {
  localStorage.removeItem(DECK_KEY)
}

export function loadGameState(): GameState | null {
  return load<GameState>(GAME_KEY)
}

export function saveGameState(state: GameState) {
  localStorage.setItem(GAME_KEY, JSON.stringify(state))
}

export function clearGameState() {
  localStorage.removeItem(GAME_KEY)
}
