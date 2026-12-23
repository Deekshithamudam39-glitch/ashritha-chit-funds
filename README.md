# Ashritha Chit Funds

Premium, frontend-only corporate website built with Next.js App Router, TypeScript, Tailwind CSS and Lucide icons.

## Requirements
- Node.js 20.9+
- npm 10+

## Install and run
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Quality checks
```bash
npm run typecheck
npm test
npm run test:e2e
npm run build
```

`npm run build` creates the static website in `out/` because `next.config.ts` enables `output: "export"`.

## Routes
- `/` Home
- `/about/`
- `/how-it-works/`
- `/examples/` and `/examples/example-a/`, `/examples/example-b/`, `/examples/example-c/`
- `/questions/`
- `/branches/`
- `/support/`
- `/visit-checklist/`
- `/disclosures/`
- `/privacy/`

## Content and compliance
All three financial examples are fictional educational illustrations. The two branch entries are explicitly fictional samples and intentionally contain no address, phone number or map location. Replace draft legal copy and sample company content only after approval and verification. No forms, customer data collection, analytics, database, API or backend are included.

## Deployment
Deploy the repository to a static-hosting provider that supports Next.js static exports. The generated `out/` folder contains the static site. On Vercel, use the Next.js framework preset and `npm run build`; the output directory is `out`.


## Visual design and motion
The interface uses the approved navy, paper, teal and brass palette, editorial headings, spacious layouts, fine borders and restrained card treatments. Subtle entrance, orbit, hover, FAQ and progress transitions are included. All motion respects `prefers-reduced-motion`; print styles simplify the checklist output.

## Production sitemap configuration

Before deployment, set `NEXT_PUBLIC_SITE_URL` to the company's approved canonical website origin (for example, the exact HTTPS domain supplied by the company, without a trailing path). The sitemap intentionally returns no URLs when this variable is missing; it will not publish a placeholder or guessed business domain.

Example environment variable name: `NEXT_PUBLIC_SITE_URL`. Run `npm install` after extracting the project to create a complete `package-lock.json` for your local environment, then commit that generated lockfile with the project.


## Validation fixes (December 2026)

The example calculator uses a strict `ExampleId` union for comparison state. Its comparison selector always excludes the currently selected example. Unit tests explicitly pass one example at a time to `netIllustration` so JavaScript's `Array.map` index is not mistaken for a discount value. The Playwright assertion targets the calculator's highlighted net amount to avoid matching the same amount in the example card.

After extracting, run `npm install`, then `npm run typecheck`, `npm test`, `npm run test:e2e`, and `npm run build`. Review dependency findings with `npm audit` before applying any fixes; avoid `npm audit fix --force` unless breaking upgrades have been reviewed.


### Windows build note

The sitemap is configured for static export (`dynamic = "force-static"`). Set `NEXT_PUBLIC_SITE_URL` to the real, approved production origin before building if you want absolute sitemap URLs. For local builds, it may be left unset; the sitemap will contain no entries until a real site URL is configured.

If Next.js reports that it found another lockfile under `C:\Users\<your-user>\package-lock.json`, check whether that parent-level lockfile belongs to another project. Do not delete it unless you know it is unused. `outputFileTracingRoot` is set to this project directory to keep output tracing scoped appropriately.
