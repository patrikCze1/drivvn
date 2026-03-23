import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { shallowRef } from 'vue'
import App from '../App.vue'
import type { Card } from '../types/types'

vi.mock('../utils/sound', () => ({
  playSnapSound: vi.fn(),
}))

const mockCards: Card[] = [
  { suit: 'spades', value: 'A' },
  { suit: 'hearts', value: 'K' },
  { suit: 'diamonds', value: 'K' },
]

let drawIndex = 0
const mockDeckId = shallowRef('test123')
const mockRemaining = shallowRef(52)
const mockLoading = shallowRef(false)
const mockError = shallowRef(false)

const mockInitDeck = vi.fn()
const mockDraw = vi.fn()
const mockReset = vi.fn()

vi.mock('../composables/useDeck', () => ({
  useDeck: () => ({
    deckId: mockDeckId,
    remaining: mockRemaining,
    loading: mockLoading,
    error: mockError,
    initDeck: mockInitDeck,
    draw: mockDraw,
    reset: mockReset,
  }),
}))

beforeEach(() => {
  localStorage.clear()
  drawIndex = 0
  mockDeckId.value = 'test123'
  mockRemaining.value = 52
  mockLoading.value = false
  mockError.value = false
  mockInitDeck.mockReset()
  mockReset.mockReset()
  mockDraw.mockReset().mockImplementation(() => {
    const card = mockCards[drawIndex % mockCards.length]!
    drawIndex++
    mockRemaining.value = 52 - drawIndex
    return Promise.resolve(card)
  })
})

describe('App', () => {
  it('renders draw button on mount', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Draw Card')
  })

  it('calls initDeck on mount when no saved deck', () => {
    mockDeckId.value = ''
    mount(App)
    expect(mockInitDeck).toHaveBeenCalled()
  })

  it('does not call initDeck on mount when deck exists', () => {
    mount(App)
    expect(mockInitDeck).not.toHaveBeenCalled()
  })

  it('shows cards remaining count', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Cards remaining: 52')
  })

  it('draws a card on button click', async () => {
    const wrapper = mount(App)
    await wrapper.find('button').trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('Cards remaining: 51')
  })

  it('shows two empty cards initially', () => {
    const wrapper = mount(App)
    const cards = wrapper.findAll('.card')
    expect(cards).toHaveLength(2)
    expect(cards[0]!.classes()).toContain('empty')
    expect(cards[1]!.classes()).toContain('empty')
  })

  it('first click shows card only in second position', async () => {
    const wrapper = mount(App)
    await wrapper.find('button').trigger('click')
    await flushPromises()
    const cards = wrapper.findAll('.card')
    expect(cards[0]!.classes()).toContain('empty')
    expect(cards[1]!.classes()).not.toContain('empty')
  })

  it('second click moves card to first position and shows new card in second', async () => {
    const wrapper = mount(App)
    await wrapper.find('button').trigger('click')
    await flushPromises()
    await wrapper.find('button').trigger('click')
    await flushPromises()
    const cards = wrapper.findAll('.card')
    expect(cards[0]!.classes()).not.toContain('empty')
    expect(cards[1]!.classes()).not.toContain('empty')
  })

  it('detects SNAP VALUE when consecutive cards have the same value', async () => {
    const wrapper = mount(App)
    // Draw ACE, KING, KING — third draw triggers SNAP VALUE
    for (let i = 0; i < 3; i++) {
      await wrapper.find('button').trigger('click')
      await flushPromises()
    }
    expect(wrapper.text()).toContain('SNAP VALUE!')
  })

  it('shows results when game ends', async () => {
    const wrapper = mount(App)
    mockRemaining.value = 0
    await flushPromises()
    expect(wrapper.text()).toContain('Suit Matches:')
    expect(wrapper.text()).toContain('Value Matches:')
    expect(wrapper.text()).toContain('Play Again')
  })
})
