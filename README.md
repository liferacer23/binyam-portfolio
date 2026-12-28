# Binyam Getachew

[Visit liferacer.dev](https://liferacer.dev) · [GitHub](https://github.com/liferacer23) · [LinkedIn](https://www.linkedin.com/in/binyam-getachew-92803b197/)

I’m a full-stack engineer and technical lead based in Dubai. This portfolio covers my work in private markets, web applications and browser-based AI tools.

## Selected work

- [Engineering leadership](https://liferacer.dev/engineering-leadership/) — how I work with product, design and QA to deliver features.
- [Full-stack fintech](https://liferacer.dev/full-stack-fintech/) — building workflows for listings, bids and transactions.
- [Claude Code and MCP](https://liferacer.dev/claude-mcp/) — giving teams read-only access to platform data.

## Run locally

Use Node.js 22 or later, npm and Python 3.

```sh
npm ci
npm run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://localhost:8000). Rebuild after editing the source.

## Structure

- `public/` contains the homepage, styles, images and browser scripts. Three.js renders the landscape.
- `stories.mjs` defines the case studies.
- `build.mjs` generates the static pages, sitemap and robots file in `dist/`. Set `PORTFOLIO_ORIGIN` to override the canonical URL.

## Deployment

GitHub Actions checks the JavaScript and builds the site on pushes and pull requests. Vercel publishes the `portfolio` branch to [liferacer.dev](https://liferacer.dev).

## Photography

Experience photos from Unsplash available for [teamwork](https://images.unsplash.com/photo-1521737711867-e3b97375f902), [code](https://images.unsplash.com/photo-1461749280684-dccba630e2f6), [retail](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d), [laptop](https://images.unsplash.com/photo-1516321318423-f06f85e504b3), [office](https://images.unsplash.com/photo-1497366811353-6870744d04b2) and [meeting](https://images.unsplash.com/photo-1517245386807-bb43f82c33c4).
