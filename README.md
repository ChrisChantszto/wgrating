# 🏠 BewerteMeinStudentenwohnheim

Rate and review student dormitories across Germany. Real reviews from real students.

## Tech Stack

- **Next.js 16** (App Router) — Full-stack React framework
- **PostgreSQL** — Database
- **Prisma** — ORM
- **Tailwind CSS v4** — Styling
- **Leaflet** — Interactive map
- **Docker** — Database container

## Getting Started

### 1. Start the database

```bash
docker compose up -d
```

### 2. Install dependencies

```bash
npm install
```

### 3. Generate Prisma client and push schema

```bash
npx prisma generate
npx prisma db push
```

### 4. Seed with sample data (30 dorms, 6 reviews)

```bash
npm run db:seed
```

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Copy `.env.example` to `.env` and adjust the `DATABASE_URL` if needed:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/bewerte_wohnheim?schema=public"
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── dorms/         # GET /api/dorms, GET /api/dorms/:slug
│   │   └── reviews/       # POST /api/reviews
│   ├── bundesland/[slug]/ # State-level dorm listings
│   ├── dorms/
│   │   ├── [id]/          # Dorm detail + reviews
│   │   └── page.tsx       # All dorms with search/filter
│   ├── layout.tsx
│   └── page.tsx           # Homepage with Germany map
├── components/
│   ├── dorm-card.tsx      # Dorm listing card
│   ├── dorm-search.tsx    # Search + filter bar
│   ├── footer.tsx
│   ├── germany-map.tsx    # Interactive Leaflet map
│   ├── header.tsx
│   ├── rating-bar.tsx     # Horizontal rating bar
│   ├── review-card.tsx    # Individual review display
│   ├── review-form.tsx    # Review submission form
│   └── star-rating.tsx    # Star rating component
├── data/
│   └── bundeslaender.ts   # German states data + rating categories
└── lib/
    └── prisma.ts          # Prisma client singleton
prisma/
├── schema.prisma          # Database schema
└── seed.ts                # Seed data (30 dorms, sample reviews)
```

## Features

- **Interactive Germany Map** — Navigate dorms by Bundesland
- **Multi-dimensional Reviews** — 9 rating categories (location, room quality, price-value, internet, facilities, management, noise, community)
- **Pros/Cons/Tips** — Structured review format (inspired by OSU Course Explorer)
- **Search & Filter** — By name, city, state, price, rating
- **Responsive Design** — Mobile-first

## Database Schema

| Table | Description |
|-------|-------------|
| `bundeslaender` | 16 German states |
| `cities` | University cities |
| `dorms` | Student dormitories with aggregated ratings |
| `reviews` | Individual reviews with 9 rating dimensions |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed sample data |
| `npm run db:studio` | Open Prisma Studio |
