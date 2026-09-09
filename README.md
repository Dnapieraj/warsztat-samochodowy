# Slot Warsztat

[![CI](https://github.com/Dnapieraj/warsztat-samochodowy/actions/workflows/ci.yml/badge.svg)](https://github.com/Dnapieraj/warsztat-samochodowy/actions/workflows/ci.yml)

**Demo na żywo:** [warsztat-samochodowy.vercel.app](https://warsztat-samochodowy.vercel.app)

Rezerwacja terminów dla jednostanowiskowego warsztatu samochodowego. Klient wybiera
usługę, dzień i godzinę (08:00–16:00, sloty 60-minutowe) — bez zakładania konta.
Zajęte i minione godziny są zablokowane. Klient może też opisać własnymi słowami, co
się dzieje z autem. Mechanik loguje się i prowadzi grafik dnia: potwierdza, oznacza
jako zrobione, odwołuje.

Projekt full-stack do portfolio. Reguły rezerwacji żyją w kodzie aplikacji i w
PostgreSQL — nie w FullCalendar, Cal.com ani żadnym SaaS do harmonogramów.

**Demo (mechanik):** `mechanik@slot.dev` / `haslo123`

---

![Strona główna](docs/01-hero.png)

![Sekcja usług](docs/02-services.png)

| Rezerwacja | Potwierdzenie |
| --- | --- |
| ![Formularz rezerwacji](docs/03-booking.png) | ![Potwierdzenie](docs/04-confirmation.png) |

| Grafik mechanika | Wersja mobilna |
| --- | --- |
| ![Panel mechanika](docs/05-panel.png) | ![Mobile](docs/06-mobile.png) |

---

## Stack

| Warstwa | Technologia |
| --- | --- |
| Framework | Next.js 16 (App Router, React Server Components, Server Actions) |
| Język | TypeScript (`strict`) |
| Baza | PostgreSQL + Prisma ORM (migracje SQL) |
| Auth | Auth.js (NextAuth v5) — credentials + JWT, `bcryptjs` |
| Styl | Tailwind CSS v4 |
| Ruch / UI | Lenis (smooth scroll), własny kursor, reveal typografii, `lucide-react` |
| Walidacja | Zod (współdzielona klient ↔ serwer) |
| Daty | `date-fns` + `Intl` w strefie Europe/Warsaw |

Bez frontendowego frameworka do stanu — wystarczają RSC, Server Actions i lokalny
stan Reacta.

---

## Jak działa blokada slotu

1. [`src/lib/slots.ts`](src/lib/slots.ts) buduje siatkę godzin z godzin otwarcia
   warsztatu i oznacza każdą jako wolną, zajętą lub minioną (Europe/Warsaw).
2. [`src/lib/booking.ts`](src/lib/booking.ts) tworzy `Booking` i `SlotLock` w jednej
   transakcji.
3. `SlotLock` ma **złożony klucz główny** `(workshopId, date, startHour)`. Druga
   próba wstawienia tej samej godziny kończy się błędem `P2002` — klient dostaje
   informację, że termin właśnie zniknął. To jest blokada wyścigu, nie `SELECT ...
   FOR UPDATE`.
4. Odwołanie kasuje `SlotLock` i ustawia status `CANCELLED`, więc godzina wraca do
   puli. Inne zmiany statusu zostawiają blokadę.
5. Ostatnia możliwa godzina startu to **15:00** — 60-minutowa robota i tak kończy
   się o 16:00.

Publiczny link potwierdzenia używa nieodgadywalnego `Booking.publicToken`, nie klucza
głównego — URL nie ujawnia identyfikatora rekordu ani danych innych klientów.

---

## Wymagania

- Node.js 20+
- Docker **albo** lokalny PostgreSQL 16

---

## Uruchomienie lokalne

```bash
cp .env.example .env
```

Wygeneruj prawdziwy `AUTH_SECRET`:

```bash
openssl rand -base64 32
```

### Baza — opcja A: Docker

```bash
docker compose up -d
```

`DATABASE_URL` i `DIRECT_URL` z `.env.example` już pasują do `docker-compose.yml`.

### Baza — opcja B: lokalny Postgres Prismy (bez Dockera)

```bash
npm run db:up
```

Skopiuj wypisany adres `postgres://...` do `.env` jako `DATABASE_URL` **i**
`DIRECT_URL`. Jeśli zapytania zwracają „prepared statement already exists", dopisz
`&pgbouncer=true&connection_limit=1` **tylko** do `DATABASE_URL`.

> `DATABASE_URL` wskazujący na `localhost` bez nasłuchującej bazy to błąd Prisma
> **P1001**.

### Instalacja, migracje, dane, start

```bash
npm install
npm run db:deploy      # prisma migrate deploy
npm run db:seed        # warsztat, 7 usług, mechanik, przykładowe rezerwacje
npm run dev
```

Aplikacja: [http://localhost:3000](http://localhost:3000) · panel:
[/login](http://localhost:3000/login)

---

## Wdrożenie (Vercel + Neon)

Rekomendowane dla projektu portfolio: darmowe, bez cold startów, kanoniczne dla
Next.js.

1. **Baza — [Neon](https://neon.tech):** utwórz projekt Postgres. Z panelu weź dwa
   connection stringi:
   - **Pooled** (host z `-pooler`) → `DATABASE_URL`
   - **Direct** (bez `-pooler`) → `DIRECT_URL`
2. **Aplikacja — [Vercel](https://vercel.com):** zaimportuj repozytorium z GitHuba.
   W *Settings → Environment Variables* ustaw:

   | Zmienna | Wartość |
   | --- | --- |
   | `DATABASE_URL` | pooled string z Neon |
   | `DIRECT_URL` | direct string z Neon |
   | `AUTH_SECRET` | `openssl rand -base64 32` |
   | `AUTH_TRUST_HOST` | `true` |

3. Deploy. Skrypt `vercel-build` sam odpala `prisma generate && prisma migrate
   deploy && next build`, więc schemat bazy tworzy się przy pierwszym wdrożeniu.
4. **Dane demo** (raz): lokalnie z `DATABASE_URL`/`DIRECT_URL` wskazującymi na Neon
   uruchom `npm run db:seed`.

Działa też każdy inny hosting z Node 20+ i Postgresem (Railway, Render, Fly.io) —
wystarczą te same cztery zmienne i `npm run db:deploy` przed startem.

---

## Skrypty

| Skrypt | Działanie |
| --- | --- |
| `npm run dev` | serwer deweloperski (Turbopack) |
| `npm run build` / `npm start` | build produkcyjny i start |
| `npm run lint` | ESLint |
| `npm test` | testy jednostkowe (Vitest) |
| `npm run test:watch` | testy w trybie watch |
| `npm run db:up` | lokalny Postgres Prismy (bez Dockera) |
| `npm run db:deploy` | `prisma migrate deploy` |
| `npm run db:migrate` | `prisma migrate dev` (interaktywne, w trakcie developmentu) |
| `npm run db:seed` | warsztat, usługi, mechanik, przykładowe rezerwacje |
| `npm run db:reset` | drop + migrate + seed (**niszczące**) |

---

## Testy i CI

Testowana jest logika, która decyduje o poprawności rezerwacji — czysta, bez
bazy i bez UI:

- `src/lib/slots.ts` — siatka godzin, „wolne / zajęte / minione", ostatni slot 15:00
- `src/lib/dates.ts` — obliczenia dat w Europe/Warsaw (przełom dnia, rok przestępny)
- `src/lib/validations.ts` — schematy Zod i normalizacja numeru telefonu
- `src/components/booking/useRovingRadio.ts` — nawigacja strzałkami po grupach wyboru (WAI-ARIA)

```bash
npm test          # 43 asercje, ~0.5 s
```

GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) na każdy
push i PR do `master` uruchamia: **lint → type-check → testy → build**. Bez
zielonego CI nie wpuszczam zmian na `master`.

## Struktura

```
src/
├─ app/
│  ├─ page.tsx                     landing + formularz rezerwacji (RSC)
│  ├─ login/                       logowanie mechanika
│  ├─ panel/                       grafik dnia (chroniony)
│  ├─ rezerwacja/potwierdzenie/    publiczne potwierdzenie po tokenie
│  ├─ actions/                     Server Actions (auth, booking, panel)
│  └─ api/auth/[...nextauth]/      handler Auth.js
├─ proxy.ts                        edge proxy (Next 16) — ochrona /panel
├─ lib/
│  ├─ slots.ts                     siatka godzin, „wolne / zajęte / minione"
│  ├─ booking.ts                   transakcje, blokada slotu, zmiany statusu
│  ├─ dates.ts                     obliczenia dat w Europe/Warsaw
│  └─ validations.ts               schematy Zod
├─ components/
│  ├─ booking/  panel/  auth/      formularze i widoki
│  ├─ site/                        sekcje landingu
│  └─ motion/                      smooth scroll, kursor, reveal
prisma/
├─ schema.prisma
├─ migrations/                     migracje SQL
└─ seed.ts
```

---

## Czego ten MVP nie robi

Płatności, SMS, GPS, faktury, magazyn części, AI, multi-warsztatowy SaaS. Nie ma też
rate-limitingu na publicznej rezerwacji — dla realnego wdrożenia trzeba dołożyć
captchę albo limit po IP.
