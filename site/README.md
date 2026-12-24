# Prototype Gallery (`/site`)

Next.js App Router + TypeScript + Tailwind gallery app for prototype index browsing.

## Data source
- `site/public/prototypes-index.json`
- Generated from root script: `node scripts/build-index.mjs`
- Demo assets are copied from `prototypes/*/demo/**` to `site/public/demos/<id>/**` by the same script
- Each new runnable demo ships with a question poster, 4-second silent preview, 15-second film with audio and editable sources. Follow [pf-demo-video](../skills/pf-demo-video/SKILL.md) and run `node video/produce.mjs <id>` at the repository root. This writes `poster.webp`, `preview.mp4` and `motion.mp4` to `site/public/previews/<id>/` and rebuilds the index. Older projects without films still use screenshots.

## Routes
- `/` list/grid of prototypes
- `/?q=2026-03-14-p002` filters the gallery to the wedding simulator
- `/?video=1` shows only ideas with a full introduction video. Combine with `favorites=1` or `q` to narrow the results.
- `/p/[id]` shows the same Korean title, summary and steps as the gallery, from `lib/idea-captions.json`. The original metadata remains searchable.
- `/p/[id]/plan` contains the planning workspace and source documents.
- `/d/[id]` stable demo wrapper route (iframes `/demos/<id>/index.html`)

## Vercel Settings (exact)
1. Framework Preset: `Next.js`
2. Root Directory: `site`
3. Build Command: `node ../scripts/build-index.mjs && next build`
4. Install Command: `npm install`
