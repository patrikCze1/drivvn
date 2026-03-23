# Drivvn Backend

REST API for managing cars and colours, built with Express, TypeScript, and SQLite.

## Prerequisites

- Node.js 24+
- pnpm 10+

## Getting Started

```bash
pnpm install
pnpm dev
```

Server starts at `http://localhost:3000`.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with hot reload |
| `pnpm build` | Compile TypeScript |
| `pnpm start` | Run compiled output |
| `pnpm test` | Run tests |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format code with Prettier |

## Docker

```bash
docker compose up
```

## API Endpoints

### Colours

| Method | Path | Description |
|--------|------|-------------|
| GET | /colours | List all colours |
| GET | /colours/:id | Get colour by ID |
| POST | /colours | Create colour |
| PUT | /colours/:id | Update colour |
| DELETE | /colours/:id | Delete colour |

### Cars

| Method | Path | Description |
|--------|------|-------------|
| GET | /cars | List cars (paginated) |
| GET | /cars/:id | Get car with colour detail |
| POST | /cars | Create car |
| PUT | /cars/:id | Update car |
| DELETE | /cars/:id | Delete car |

**Query params** for `GET /cars`: `page` (default 1), `limit` (default 10, max 100).

## Project Structure

```
src/
  app.ts              # Express app setup
  index.ts            # Server entry point
  db/                 # Database connection and schema
  types/              # TypeScript type definitions
  repos/              # Data access layer
  services/           # Business logic
  validations/        # Input validation
  routes/             # HTTP route handlers
  errors/             # Custom error classes
  middleware/         # Express middleware
```
