import { describe, it, expect } from 'vitest'
import { suitSymbol, suitColor } from '../utils/game'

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
