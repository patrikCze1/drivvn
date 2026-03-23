import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useDeck } from '../composables/useDeck'

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

beforeEach(() => {
  mockFetch.mockReset()
})

describe('useDeck', () => {
  describe('initDeck', () => {
    it('fetches a new shuffled deck and sets deckId', async () => {
      mockFetch.mockResolvedValue({
        json: () =>
          Promise.resolve({ success: true, deck_id: 'abc123', shuffled: true, remaining: 52 }),
      })

      const { deckId, remaining, initDeck } = useDeck()
      await initDeck()

      expect(deckId.value).toBe('abc123')
      expect(remaining.value).toBe(52)
      expect(mockFetch).toHaveBeenCalledWith(
        'https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1',
      )
    })

    it('sets error on failure', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'))

      const { error, initDeck } = useDeck()
      await initDeck()

      expect(error.value).toBe(true)
    })

    it('manages loading state', async () => {
      let resolvePromise!: (value: unknown) => void
      mockFetch.mockReturnValue(
        new Promise((resolve) => {
          resolvePromise = resolve
        }),
      )

      const { loading, initDeck } = useDeck()
      const promise = initDeck()

      expect(loading.value).toBe(true)

      resolvePromise({
        json: () =>
          Promise.resolve({ success: true, deck_id: 'abc123', shuffled: true, remaining: 52 }),
      })
      await promise

      expect(loading.value).toBe(false)
    })
  })

  describe('draw', () => {
    it('draws a card and updates remaining', async () => {
      mockFetch
        .mockResolvedValueOnce({
          json: () =>
            Promise.resolve({ success: true, deck_id: 'abc123', shuffled: true, remaining: 52 }),
        })
        .mockResolvedValueOnce({
          json: () =>
            Promise.resolve({
              success: true,
              deck_id: 'abc123',
              cards: [{ code: 'AS', image: '', images: {}, value: 'ACE', suit: 'SPADES' }],
              remaining: 51,
            }),
        })

      const { remaining, initDeck, draw } = useDeck()
      await initDeck()

      const card = await draw()

      expect(card).toEqual({ suit: 'spades', value: 'A' })
      expect(remaining.value).toBe(51)
    })

    it('maps face cards correctly', async () => {
      mockFetch
        .mockResolvedValueOnce({
          json: () =>
            Promise.resolve({ success: true, deck_id: 'abc123', shuffled: true, remaining: 52 }),
        })
        .mockResolvedValueOnce({
          json: () =>
            Promise.resolve({
              success: true,
              deck_id: 'abc123',
              cards: [{ code: 'KH', image: '', images: {}, value: 'KING', suit: 'HEARTS' }],
              remaining: 51,
            }),
        })

      const { initDeck, draw } = useDeck()
      await initDeck()

      const card = await draw()
      expect(card).toEqual({ suit: 'hearts', value: 'K' })
    })

    it('returns null if deck not initialized', async () => {
      const { draw } = useDeck()
      const card = await draw()
      expect(card).toBeNull()
    })

    it('sets error on failure', async () => {
      mockFetch
        .mockResolvedValueOnce({
          json: () =>
            Promise.resolve({ success: true, deck_id: 'abc123', shuffled: true, remaining: 52 }),
        })
        .mockRejectedValueOnce(new Error('Network error'))

      const { error, initDeck, draw } = useDeck()
      await initDeck()
      await draw()

      expect(error.value).toBe(true)
    })
  })

  describe('reset', () => {
    it('fetches a new deck', async () => {
      mockFetch
        .mockResolvedValueOnce({
          json: () =>
            Promise.resolve({ success: true, deck_id: 'first', shuffled: true, remaining: 52 }),
        })
        .mockResolvedValueOnce({
          json: () =>
            Promise.resolve({ success: true, deck_id: 'second', shuffled: true, remaining: 52 }),
        })

      const { deckId, initDeck, reset } = useDeck()
      await initDeck()
      expect(deckId.value).toBe('first')

      await reset()
      expect(deckId.value).toBe('second')
    })
  })
})
