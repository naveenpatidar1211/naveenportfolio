# Naveen Patidar · Portfolio

A one-page portfolio for freelance clients, built with Next.js 16, TypeScript, Tailwind CSS 4 and Framer Motion. It builds to plain static HTML.

## Run it

```bash
npm install      # first time only
npm run dev      # live preview at http://localhost:3000
npm run build    # production build → ./out
```

## Where to change things

| What | File |
|---|---|
| Project text, demo links, repo links, stack | `data/projects.ts` |
| Name, headline, email, Calendly, LinkedIn, Fiverr, services, skills, experience | `data/site.ts` |
| Colours and fonts | `app/globals.css`, `app/layout.tsx` |

To add a project, copy an entry in `data/projects.ts`. Set `group` to `freelance`, `lab` or `more`.
Useful flags: `codePrivate: true` shows "Code on request", `confidential: true` shows the confidential notice, and `versions: [...]` shows a v1/v2 timeline.

## Adding your cover images (from ChatGPT)

1. Generate each image using the prompts in `../PORTFOLIO_CONTENT.md` (16:9, e.g. 1600×900).
2. Save it in `public/projects/` with the project's slug as its name, for example:
   `01-rfq.png`, `02-odoo.png`, `03-healthcare.png`, `04-stock-ai.png`, `05-seo-mcp.png`, `06-medical-research.png`,
   `07-content-agents.png`, `08-roleplay.png`, `09-finchat.png`, `10-chatpdf-azure.png`, `11-srs-agent.png`, `12-pos-automation.png`
   (`.jpg` and `.webp` also work).
3. Run `npm run build`. Your image replaces the SVG placeholder automatically, with no code changes.

To regenerate the SVG placeholders, run `npm run covers`.

## Deploy (Vercel, free)

1. Push this folder to a GitHub repo.
2. On vercel.com, choose **Add New → Project**, import the repo and click **Deploy** (no settings needed).
3. To keep your old address, open your old `portfolio-app` project on Vercel, go to **Settings → Git**, and connect it to the new repo.

Because the site is a static export, it also works on Netlify, Cloudflare Pages or GitHub Pages. Upload the `out/` folder.

## Confidentiality

Client and employer names are deliberately generic ("US construction firm", "AI product lab" and so on). Keep it that way when you add projects.
