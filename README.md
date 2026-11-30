# Portfolio: Aditya Samsher Singh

**Live:** [commanderportfolio.netlify.app](https://commanderportfolio.netlify.app)

My personal portfolio: full-stack and applied AI work, led by two production case studies (FieldPulse and the ELETTRO Intelligence Portal) plus my open-source projects.

## Features

- **Case studies with measured results:** problem, what I built, how it runs, and outcomes for FieldPulse and the Intelligence Portal
- **All projects with category filters** (AI & ML, Full-stack, Data & BI, Computer vision), with code and live-demo links
- **Data-driven content:** all text lives in `src/data.ts`, so the site updates without touching the layout
- Dark, minimal, mobile-first design with no animation library; Netlify Forms contact form
- SPA routing on Netlify, with every route served by `index.html` so direct links and refreshes work

## Tech

React 19 · TypeScript · Vite 6 · plain CSS · Netlify

## Run locally

```bash
git clone https://github.com/Commanderadi/portfolio.git
cd portfolio
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

## Deploy

Netlify builds `npm run build` and publishes `dist/` (Node 20); see `netlify.toml`.

## License

See [LICENSE](LICENSE).
