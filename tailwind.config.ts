import type { Config } from 'tailwindcss'

// Tailwind v4 derives most config from `@theme` in src/index.css and the
// @tailwindcss/vite plugin auto-detects content. This file documents the
// content sources and keeps tooling that expects a config file happy.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
} satisfies Config
