import { SUIT_COLORS, SUIT_SYMBOLS } from '@/utils/constants'
import type { Card } from '@/types/types'

export function suitSymbol(card: Card | null): string | undefined {
  return card ? SUIT_SYMBOLS[card.suit] : undefined
}

export function suitColor(card: Card | null): string | undefined {
  return card ? SUIT_COLORS[card.suit] : undefined
}
