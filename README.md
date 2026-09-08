# Slot Warsztat

Car workshop booking for a single bay. A customer picks a service, a day, and an hour (08:00–16:00, 60-minute slots) without creating an account. Taken hours are disabled. A mechanic signs in and runs the day’s board: confirm, mark done, or cancel.

This is a learning / CV full-stack project. The booking rules live in application code and Postgres — not in FullCalendar, Cal.com, or any scheduling SaaS.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Prisma + PostgreSQL
- NextAuth (Auth.js) with email/password credentials
- date-fns for Polish date labels on confirmation and the mechanic board

## How a slot is locked

1. `src/lib/slots.ts` builds the hour grid from the workshop’s open/close hours and marks hours as free, taken, or already in the past (Europe/Warsaw).
2. `src/lib/booking.ts` creates a `Booking` and a `SlotLock` in one transaction.
3. `SlotLock` has a composite primary key `(workshopId, date, startHour)`. A second insert for the same hour fails (`P2002`) and the customer sees that the slot was just taken.
4. Cancel deletes the lock and sets status to `CANCELLED`, so that hour can be booked again. Status changes other than cancel leave the lock in place.

Last bookable start is **15:00**, so a 60-minute job still finishes at 16:00.

## Prerequisites

- Node.js 20+
- Docker (for Postgres) **or** a local PostgreSQL 16 database

## Setup

```bash
cp .env.example .env
```

Generate a real `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

Paste it into `.env`. For local Docker Postgres the default `DATABASE_URL` already matches `docker-compose.yml`:

```
postgresql://slot:slot@localhost:5432/slot_warsztat?schema=public
```

### Option A — Docker Postgres

```bash
docker compose up -d
```

`DATABASE_URL` in `.env.example` already matches this compose file.

### Option B — Prisma's local Postgres (no Docker)

```bash
npm run db:up
```

Copy the printed `postgres://...` URL into `.env` as `DATABASE_URL`. If queries fail with “prepared statement already exists”, append `&pgbouncer=true&connection_limit=1`. Then migrate and seed as below.

A `DATABASE_URL` pointing at `localhost:5432` with nothing listening there is Prisma error **P1001**.

Install, migrate, seed, run:

```bash
npm install
npx prisma migrate deploy
npm run db:seed
npm run dev
```

App: [http://localhost:3000](http://localhost:3000)

If you prefer Prisma’s interactive migrate during development:

```bash
npm run db:migrate
npm run db:seed
```

You can also point `DATABASE_URL` at any PostgreSQL 16 instance (create a `slot_warsztat` database first).

## Demo login (mechanic)

- Email: `mechanik@slot.dev`
- Password: `haslo123`

Seed also creates one workshop, three services (oil change, tires, inspection), and three sample bookings.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run db:up` | Start Prisma’s local Postgres (no Docker) |
| `npx prisma migrate deploy` | Apply SQL migrations |
| `npm run db:seed` | Workshop, services, mechanic, demo bookings |
| `npm run db:reset` | Drop, migrate, seed (destructive) |
| `npm run build` / `npm start` | Production build |

## What this MVP does not include

Payments, SMS, GPS, invoices, parts inventory, AI, or multi-workshop SaaS.
