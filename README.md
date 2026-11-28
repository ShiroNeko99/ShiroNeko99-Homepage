# ShiroNeko99 Homepage

Source code for my personal homepage at **[shironeko99.com](https://shironeko99.com/)**.

[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff)](https://vite.dev/) [![React](https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB)](https://react.dev/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-%2338B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/) [![License: MIT](https://img.shields.io/badge/License-MIT-cc3d67.svg)](LICENSE)

![The ShiroNeko Line station board](public/og-image.png)

## The design: the ShiroNeko Line

The site is designed as one train line, styled after Japanese station signage.

- **The hero is a station-name board.** It has the SN 99 badge, the name, a sakura line stripe, and a "Next" button that takes you to the work.
- **Sections are stops.** The navbar is a line map that fills in sakura up to the section you are reading. On desktop, a rail runs down the page and each stop lights up as you reach it.
- **Projects are transfer lines.** Each one has its own colour, a station code (TC, FM, CC) and a dated status band.
- **The logo** is a station-number badge: a sakura ring with cat ears (*shiro neko* means "white cat"), the code SN 99, and a cherry-blossom charm on the collar. At small sizes the blossom fills the cat's face instead.
- **Day and Night Line.** Light and dark themes with a switch in the navbar. The site follows your device setting until you pick one, and remembers your choice.
- **Motion** stays on the line: the stripe sweeps in, the transfer lines draw out, the charm swings, and the rail fills as you scroll. All of it turns off when you set *reduce motion*.
- **Type** is Overpass, a face derived from highway signage. Overpass Mono is used for dates and codes. Outside the station name there are only two text sizes, ranked by weight and case.

The full design system (tokens, components, rules) is in [DESIGN.md](DESIGN.md). Product context is in [PRODUCT.md](PRODUCT.md).

## Development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # client build + build-time prerender into dist/
npm run preview   # serve dist/ at http://localhost:4173
```

`npm run build` runs three steps:

1. `vite build`
2. an SSR build of `src/entry-server.jsx`
3. `scripts/prerender.mjs`, which writes the rendered HTML for `/` and `/archive` into `dist/`

Search engines and link previews therefore see real content, and the browser then hydrates it (`src/main.jsx`). `/archive` is marked `noindex`.

## Where things live

| What | File |
| --- | --- |
| Page text | `src/locales/en_EN.json` |
| Email, social links, stops, projects (transfer lines) | `src/data/site.js` |
| Colour tokens (Day and Night), motion | `src/index.css` |
| Page sections | `src/App.jsx` |
| Navbar line map | `src/components/Navbar.jsx` |
| Logo | `src/components/Logo.jsx`, `public/favicon.svg` |
| Day/Night switch | `src/components/ThemeToggle.jsx` (+ the boot script in `index.html`) |
| SEO tags, Open Graph, JSON-LD | `index.html` |
| Share image (1200×630) | `public/og-image.png` |
| Sitemap and robots | `public/sitemap.xml`, `public/robots.txt` |

### Adding a project

Add an entry to `projects` in `src/data/site.js`:

```js
{ key: "my_project", code: "MP", color: "var(--color-mint)", url: "https://…" }
```

Then add its text under `works.my_project` in `src/locales/en_EN.json` (`title`, `status`, `description`). Put the year first in `status` (for example `"2025 · Website"`). Years render in mono, words in Overpass. The first project in the list is the featured card, and it also needs `image`, `imageWidth`, `imageHeight` and `tags`.

## License

The **code** is released under the [MIT License](LICENSE).

The **content and brand** are all rights reserved: my name and handle, the SN 99 logo, the written copy and the project images. See [NOTICE.md](NOTICE.md) for exactly what that covers. You are welcome to fork the code for your own site, but please swap in your own content and logo.

Made with ❤️ by ShiroNeko_99
