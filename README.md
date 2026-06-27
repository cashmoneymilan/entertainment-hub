# Entertainment Hub

A personal entertainment dashboard that puts anime, manga, movies, TV, and live sports in one place.

## What This Is

Entertainment Hub is a Next.js app with a unified interface for browsing and consuming entertainment. Search for an anime and watch it. Find a manga and read it. Check live sports scores or pull up today's football fixtures. Everything routes through open APIs with no login required.

## Sections

| Section | What It Does |
|---------|-------------|
| Anime | Browse trending, search, watch episodes |
| Manga | Browse trending, search, read chapters |
| Movies | Browse popular, search by title, view details |
| TV | Trending and popular shows |
| Sports | Live match scores, today's fixtures by sport |
| Football | Historical match data via Footballia |
| Multiview | Watch multiple streams side by side |
| Downloads | Track and manage download queue |

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Anime/Manga | AniList GraphQL API |
| Movies/TV | TMDB API |

## Getting Started

Requires Node.js 18+.

```bash
npm install
cp .env.local.example .env.local
# Add your TMDB API key and any other required keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## License

MIT
