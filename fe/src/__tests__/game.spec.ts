import { describe, it, expect } from 'vitest'
import { createDeck, shuffle, suitSymbol, suitColor } from '../utils/game'

describe('createDeck', () => {
  it('creates a deck of 52 cards', () => {
    const deck = createDeck()
    expect(deck).toHaveLength(52)
  })

  it('contains 4 suits with 13 values each', () => {
    const deck = createDeck()
    const suits = new Set(deck.map((c) => c.suit))
    expect(suits.size).toBe(4)

    for (const suit of suits) {
      expect(deck.filter((c) => c.suit === suit)).toHaveLength(13)
    }
  })

  it('has no duplicate cards', () => {
    const deck = createDeck()
    const keys = deck.map((c) => `${c.suit}-${c.value}`)
    expect(new Set(keys).size).toBe(52)
  })
})

describe('shuffle', () => {
  it('returns a deck with the same 52 cards', () => {
    const deck = createDeck()
    const shuffled = shuffle(deck)
    expect(shuffled).toHaveLength(52)
    expect(shuffled.sort((a, b) => `${a.suit}${a.value}`.localeCompare(`${b.suit}${b.value}`))).toEqual(
      deck.sort((a, b) => `${a.suit}${a.value}`.localeCompare(`${b.suit}${b.value}`)),
    )
  })

  it('does not mutate the original array', () => {
    const deck = createDeck()
    const copy = [...deck]
    shuffle(deck)
    expect(deck).toEqual(copy)
  })
})

describe('suitSymbol', () => {
  it('returns correct symbols', () => {
    expect(suitSymbol({ suit: 'hearts', value: 'A' })).toBe('\u2665')
    expect(suitSymbol({ suit: 'diamonds', value: 'A' })).toBe('\u2666')
    expect(suitSymbol({ suit: 'clubs', value: 'A' })).toBe('\u2663')
    expect(suitSymbol({ suit: 'spades', value: 'A' })).toBe('\u2660')
  })

  it('returns undefined for null', () => {
    expect(suitSymbol(null)).toBeUndefined()
  })
})

describe('suitColor', () => {
  it('returns red for hearts and diamonds', () => {
    expect(suitColor({ suit: 'hearts', value: 'A' })).toBe('red')
    expect(suitColor({ suit: 'diamonds', value: 'A' })).toBe('red')
  })

  it('returns black for clubs and spades', () => {
    expect(suitColor({ suit: 'clubs', value: 'A' })).toBe('black')
    expect(suitColor({ suit: 'spades', value: 'A' })).toBe('black')
  })

  it('returns undefined for null', () => {
    expect(suitColor(null)).toBeUndefined()
  })
})
