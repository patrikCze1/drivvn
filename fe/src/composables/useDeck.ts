import { shallowRef, watch } from 'vue'
import type {
  ApiCard,
  Card,
  DeckResponse,
  DrawResponse,
  ErrorResponse,
  Suit,
  Value,
} from '@/types/types'
import { loadDeckState, saveDeckState, clearDeckState } from '@/utils/storage'

const API_BASE = 'https://deckofcardsapi.com/api/deck'

const VALUE_MAP: Record<string, Value> = {
  ACE: 'A',
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9',
  '10': '10',
  JACK: 'J',
  QUEEN: 'Q',
  KING: 'K',
}

const SUIT_MAP: Record<string, Suit> = {
  HEARTS: 'hearts',
  DIAMONDS: 'diamonds',
  CLUBS: 'clubs',
  SPADES: 'spades',
}

function mapApiCard(apiCard: ApiCard): Card {
  return {
    suit: SUIT_MAP[apiCard.suit]!,
    value: VALUE_MAP[apiCard.value]!,
  }
}

function responseIsError<T>(res: T | ErrorResponse): res is ErrorResponse {
  return (res as ErrorResponse).error !== undefined
}

export function useDeck() {
  const saved = loadDeckState()
  const deckId = shallowRef(saved?.deckId ?? '')
  const remaining = shallowRef(saved?.remaining ?? 52)
  const loading = shallowRef(false)
  const error = shallowRef<boolean | string>(false)

  watch([deckId, remaining], () => {
    if (deckId.value) {
      saveDeckState({ deckId: deckId.value, remaining: remaining.value })
    }
  })

  async function initDeck() {
    loading.value = true
    error.value = false
    try {
      const res = await fetch(`${API_BASE}/new/shuffle/?deck_count=1`)
      const data: DeckResponse | ErrorResponse = await res.json()

      if (responseIsError(data)) {
        error.value = data.error
      } else {
        deckId.value = data.deck_id
        remaining.value = data.remaining
      }
    } catch (e) {
      console.error(e)
      error.value = true
    } finally {
      loading.value = false
    }
  }

  async function draw(): Promise<Card | null> {
    if (!deckId.value || remaining.value === 0 || loading.value) return null

    loading.value = true
    error.value = false
    try {
      const res = await fetch(`${API_BASE}/${deckId.value}/draw/?count=1`)
      const data: DrawResponse | ErrorResponse = await res.json()

      if (responseIsError(data)) {
        error.value = data.error
        return null
      }

      remaining.value = data.remaining
      return mapApiCard(data.cards[0]!)
    } catch (e) {
      console.error(e)
      error.value = true
      return null
    } finally {
      loading.value = false
    }
  }

  async function reset() {
    clearDeckState()
    await initDeck()
  }

  return { deckId, remaining, loading, error, initDeck, draw, reset }
}
