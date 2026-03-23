import { SUIT_COLORS, SUIT_SYMBOLS, SUITS, VALUES } from '@/utils/constants'
import type { Card } from '@/types/types'

export function createDeck(): Card[] {
  return SUITS.flatMap((suit) => VALUES.map((value) => ({ suit, value })))
}

export function shuffle(arr: Card[]): Card[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}

export function suitSymbol(card: Card | null): string | undefined {
  return card ? SUIT_SYMBOLS[card.suit] : undefined
}

export function suitColor(card: Card | null): string | undefined {
  return card ? SUIT_COLORS[card.suit] : undefined
}
