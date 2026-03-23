# SNAP Card Game

A card matching game built with Vue 3 and TypeScript.

## Rules

1. A standard 52-card French deck is shuffled at the start
2. Click **Draw Card** to reveal a card
3. Each draw moves the current card to the left and reveals a new card on the right
4. If both cards share the same suit → **SNAP SUIT!**
5. If both cards share the same value → **SNAP VALUE!**
6. After all 52 cards are drawn, the game ends and displays the final score

## Tech Stack

- Vue 3 + TypeScript
- Vite
- Vitest (unit tests)
- Playwright (E2E tests)

## Project Structure

```
src/
├── components/
│   ├── AppButton.vue    # Draw card button
│   └── AppCard.vue      # Card display with flip/slide animations
├── types/
│   └── types.d.ts       # Card, Suit, Value types
├── utils/
│   ├── constants.ts     # Suits, values, symbols, colors
│   ├── game.ts          # Deck creation, shuffle, suit helpers
│   └── sound.ts         # Web Audio API snap sound
├── __tests__/           # Unit tests
├── App.vue              # Game logic and layout
└── main.ts              # App entry point
e2e/
└── vue.spec.ts          # E2E tests
```

## Setup

```sh
pnpm install
```

### Development

```sh
pnpm dev
```

### Build

```sh
pnpm build
```

### Tests

```sh
# Unit tests
pnpm test:unit

# E2E tests (install browsers on first run)
npx playwright install
pnpm test:e2e
```

### Lint & Format

```sh
pnpm lint
pnpm format
```

### Docker

```sh
docker compose up --build
```

App runs at `http://localhost:8080`.
