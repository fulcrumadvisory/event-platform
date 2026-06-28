# EventOS — AI-powered event operations platform

Phase 0 static prototype. A fully clickable demo of an event operations
platform covering two verticals — **Weddings** and **Corporate Events** —
with a role switcher, AI-flavored planning, budgeting, vendor management,
contracts, insurance, payments, marketplace and day-of execution.

> All data is mocked TypeScript. No backend, no auth, no API calls.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `react-router-dom` with `HashRouter` (required for GitHub Pages)
- `lucide-react` icons

## Run locally

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build to ./dist
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Deployment

Configured for GitHub Pages at `https://<user>.github.io/event-platform/`:

- `vite.config.ts` sets `base: '/event-platform/'`
- `src/main.tsx` uses `HashRouter` so deep links survive a page refresh
- `.github/workflows/deploy.yml` builds and publishes `./dist` on push to `main`

## Demo guide

1. **Landing** — pick the Wedding or Corporate template to enter the demo.
2. **Role switcher** (topbar) — switch between Couple/Owner, Planner, Guest,
   Photographer, etc. Nav items show/hide per role.
3. **Event switcher** (topbar) — toggle between the
   *Taylor & Morgan Wedding* and *Acme Q3 Leadership Summit*. Labels and data
   adapt (Guests↔Attendees, Timeline↔Agenda, Shot List↔Speakers).
4. **Wizard** (`/wizard`) — 5-step setup that generates a starter plan.

## Structure

```
src/
  data/        mock events, guests, vendors, budget, tasks, photos, nav
  components/   Layout, Sidebar, RoleSwitcher, EventSwitcher, shared UI
  pages/        Landing, Dashboard, Wizard, Budget, Guests, Vendors,
                Timeline, Contracts, Insurance, Payments, Marketplace, ShotList
  EventContext.tsx  active vertical + role state
  App.tsx           routes
```
