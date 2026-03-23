export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades'
export type Value = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K'

export interface Card {
  suit: Suit
  value: Value
}

export interface ErrorResponse {
  success: boolean
  error: string
}

export interface DeckResponse {
  success: boolean
  deck_id: string
  shuffled: boolean
  remaining: number
}

export interface DrawResponse {
  success: boolean
  deck_id: string
  cards: ApiCard[]
  remaining: number
}

export interface ApiCard {
  code: string
  image: string
  images: Record<string, string>
  value: string
  suit: string
}
