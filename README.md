# virtualblakewillis.com

Blake Willis's portfolio site, live at [virtualblakewillis.com](https://virtualblakewillis.com).

## Layout

This is a [pnpm](https://pnpm.io) workspace with two packages:

| Package   | What it is |
| --------- | ---------- |
| `web/`    | The site: React, TypeScript and Vite, styled with Tailwind and SCSS. See `web/styleguide.md`. |
| `resume/` | Resume data (`resume/data/*.json`), its types, and a validator, used by the upcoming Resume Tailor. |

Project docs live in `GLOSSARY.md` (domain terms) and `docs/adr/` (architecture decisions).

## Development

Requires Node 24 and pnpm (version pinned in `package.json`).

```sh
pnpm install
pnpm dev        # run the site locally
pnpm build      # validate resume data, then build the site to web/dist
pnpm test       # run tests in every package
pnpm typecheck  # typecheck every package
pnpm lint       # lint the site
```

The contact form uses EmailJS. To send mail locally, set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` in `web/.env.local`.

## Deployment

Every push to `main` runs `.github/workflows/static.yml`, which typechecks, tests, builds and deploys `web/dist` to GitHub Pages.
