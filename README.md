# FE & BE tasks

A full-stack application consisting of a REST API backend and a SNAP card game frontend.

## Project Structure

```
be/   # Backend - REST API for cars and colours
fe/   # Frontend - SNAP card game
```

## Backend

REST API for managing cars and colours built with:

- Node.js 24+ / Express 5
- TypeScript
- SQLite (better-sqlite3)
- Vitest + Supertest for testing

### API Endpoints

- **Colours** — full CRUD
- **Cars** — full CRUD with pagination (`page`, `limit` query params), linked to colours

### Running

```bash
cd be
pnpm install
pnpm dev        # http://localhost:3000
```

Or with Docker:

```bash
cd be
docker compose up   # http://localhost:3000
```

## Frontend

Interactive SNAP card game built with:

- Vue 3 + TypeScript
- Vite
- [Deck of Cards API](https://deckofcardsapi.com) for card management
- Vitest for unit tests, Playwright for E2E

### Features

- Suit and value matching (SNAP SUIT! / SNAP VALUE!)
- Animated card flips and transitions
- Sound effects
- Persistent game state via localStorage
- Score tracking

### Running

```bash
cd fe
pnpm install
pnpm dev        # http://localhost:5173
```

Or with Docker:

```bash
cd fe
docker compose up   # http://localhost:8080
```

## Testing

```bash
# Backend
cd be && pnpm test

# Frontend unit tests
cd fe && pnpm test:unit

# Frontend E2E tests
cd fe && pnpm test:e2e
```
