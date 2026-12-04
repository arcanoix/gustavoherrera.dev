# Portfolio design system

## Colors and radius

| Token | Light | Dark | Source |
| --- | --- | --- | --- |
| `--background` | `210 40% 98%` | `252 29% 4%` | `src/styles/globals.css` |
| `--foreground` | `222.2 84% 4.9%` | `210 40% 98%` | `src/styles/globals.css` |
| `--card` | `0 0% 100%` | `255 25% 9%` | `src/styles/globals.css` |
| `--card-foreground` | `222.2 84% 4.9%` | `210 40% 98%` | `src/styles/globals.css` |
| `--popover` | `0 0% 100%` | `255 25% 9%` | `src/styles/globals.css` |
| `--popover-foreground` | `222.2 84% 4.9%` | `210 40% 98%` | `src/styles/globals.css` |
| `--primary` | `222.2 47.4% 11.2%` | `210 40% 98%` | `src/styles/globals.css` |
| `--primary-foreground` | `210 40% 98%` | `222.2 47.4% 11.2%` | `src/styles/globals.css` |
| `--secondary` | `210 40% 96.1%` | `217.2 32.6% 14%` | `src/styles/globals.css` |
| `--secondary-foreground` | `222.2 47.4% 11.2%` | `210 40% 98%` | `src/styles/globals.css` |
| `--muted` | `210 40% 96.1%` | `217.2 32.6% 14%` | `src/styles/globals.css` |
| `--muted-foreground` | `215.4 16.3% 46.9%` | `215 20.2% 65.1%` | `src/styles/globals.css` |
| `--accent` | `262 83% 58%` | `262 83% 58%` | `src/styles/globals.css` |
| `--accent-foreground` | `210 40% 98%` | `222.2 47.4% 11.2%` | `src/styles/globals.css` |
| `--destructive` | `0 84.2% 60.2%` | `0 62.8% 30.6%` | `src/styles/globals.css` |
| `--destructive-foreground` | `210 40% 98%` | `210 40% 98%` | `src/styles/globals.css` |
| `--border` | `214.3 31.8% 91.4%` | `217.2 25% 15%` | `src/styles/globals.css` |
| `--input` | `214.3 31.8% 91.4%` | `217.2 25% 15%` | `src/styles/globals.css` |
| `--ring` | `262 83% 58%` | `262 83% 58%` | `src/styles/globals.css` |
| `--radius` | `1rem` | `inherits light` | `src/styles/globals.css` |
| `--surface` | `rgba(255, 255, 255, 0.8)` | `rgba(12, 11, 18, 0.78)` | `src/styles/globals.css` |
| `--surface-border` | `rgba(109, 40, 217, 0.16)` | `rgba(196, 181, 253, 0.14)` | `src/styles/globals.css` |

## Typography

Body: Hanken Grotesk, system-ui, -apple-system, sans-serif. Display accent: Michroma, Hanken Grotesk, sans-serif. Standalone artboards use system-ui in place of web fonts. Source: `src/styles/globals.css`.

## Spacing and components

Use Tailwind’s default spacing scale; no custom scale in `tailwind.config.mjs`. Its rounded sizes map to radius, radius minus 2px, and radius minus 4px. Use background/foreground for the page, card or surface for grouped content, primary for solid actions, border for separation, ring for focus, and accent for emphasis.
