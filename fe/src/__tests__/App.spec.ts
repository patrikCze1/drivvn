import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'

vi.mock('../utils/sound', () => ({
  playSnapSound: vi.fn(),
}))

describe('App', () => {
  it('renders draw button on mount', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Draw Card')
  })

  it('shows cards remaining count', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Cards remaining: 52')
  })

  it('draws a card on button click', async () => {
    const wrapper = mount(App)
    await wrapper.find('button').trigger('click')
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
    const cards = wrapper.findAll('.card')
    expect(cards[0]!.classes()).toContain('empty')
    expect(cards[1]!.classes()).not.toContain('empty')
  })

  it('second click moves card to first position and shows new card in second', async () => {
    const wrapper = mount(App)
    await wrapper.find('button').trigger('click')
    await wrapper.find('button').trigger('click')
    const cards = wrapper.findAll('.card')
    expect(cards[0]!.classes()).not.toContain('empty')
    expect(cards[1]!.classes()).not.toContain('empty')
  })

  it('ends game after 52 draws and shows results', async () => {
    const wrapper = mount(App)
    for (let i = 0; i < 52; i++) {
      await wrapper.find('button').trigger('click')
    }
    expect(wrapper.text()).toContain('Suit Matches:')
    expect(wrapper.text()).toContain('Value Matches:')
    expect(wrapper.text()).toContain('Play Again')
    expect(wrapper.text()).not.toContain('Draw Card')
  })

  it('resets game when Play Again is clicked', async () => {
    const wrapper = mount(App)
    for (let i = 0; i < 52; i++) {
      await wrapper.find('button').trigger('click')
    }
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('Cards remaining: 52')
    expect(wrapper.text()).toContain('Draw Card')
  })
})
