# Ballentine Insurance Group website rebuild (insure-big.com)

## Stack

- **Language / Runtime**: JavaScript (Astro components, ESM), Node 22.12 or newer
- **Framework**: Astro 7 static site builder, output is plain HTML files
- **Styling**: Tailwind CSS 4 via @tailwindcss/vite
- **Key dependencies**: sharp (image generation), @fontsource/poppins and @fontsource/cantarell (self hosted fonts), lighthouse and playwright-core (dev only, measurement)
- **Package manager**: npm

## Build approach

Skateboard, then GA workflow: ship the thinnest usable whole, grow it release by release, and run architect, develop, verify, test, review, document on every feature (recorded in docs/scope/chat-widget/scope.md).

## Commands

All build commands run inside `site/`:

```bash
# Install (inside site/)
npm install --ignore-scripts

# Dev server
npm run dev

# Build plus every automated check (the deploy gate)
npm run build:verify

# Real Lighthouse scores on a normal machine (blocked inside the DSH sandbox)
npm run measure
```

## Specs

Stored in `docs/specs/`. The site's own decisions live in `website-scope.md` at the root; the chat assistant project is scoped in `docs/scope/chat-widget/scope.md` with specs 0007 through 0010.

## Rules

- `website-scope.md` (v2) is the single source of truth for scope decisions. Superseded planning docs carry a banner pointing at it.
- Git hygiene: never commit `evidence/` (client PII), `video_sop/` (4.5 GB of raw recordings), `.npm-cache/`, `node_modules/`, `dist/`, `site/reports/`, `site/.agents/` (vendored skill packs), or `Staff-Sign In Credentials.txt` (live staff credentials; it must stay out of git).
- The 7 indexed URLs and every canonical must stay byte identical. The rules live in site/AGENTS.md.
- Sandbox quirks: npm install needs `--ignore-scripts` and must never use `--omit=optional` (Astro 7 needs the rolldown native binding). Set `ASTRO_TELEMETRY_DISABLED=1` before builds: Astro telemetry writes outside the workspace.
- The deploy gate is `npm run build:verify` green. Never deploy without it.

## Agent skills

The chat brain, search, and ingest n8n workflows (BIG - RAG Chat, BIG - RAG Search, BIG - RAG Ingest on n8n.insure-big.com) are governed by the global n8n skills in `~/.agents/skills/`: `n8n-agents-official`, `n8n-error-handling-official`, `n8n-credentials-and-security-official`, `using-n8n-skills-official`, `using-n8n-mcp-skills`, `n8n-code-javascript`, and `n8n-expression-syntax`. Their specs are 0007 (RAG index), 0008 (chat brain), 0009 (chat delivery), and 0010 (chat widget).

Installed as project skills in `site/.agents/skills/` (one per technology, chosen on 2026-10-14):

- [astro](site/.agents/skills/astro/): `terminalskills/skills`, Astro build guidance
- [tailwind-css](site/.agents/skills/tailwind-css/): `cosmicstack-labs/mercury-agent-skills`, Tailwind CSS authoring
- [netlify-config](site/.agents/skills/netlify-config/): `netlify/context-and-tools`, Netlify config and deploy
- [playwright-cli](site/.agents/skills/playwright-cli/): `microsoft/playwright-cli`, browser automation for measurement and screenshots
- [lighthouse](site/.agents/skills/lighthouse/): `adwilkinson/claude-code-tools`, Lighthouse runs and reading results
- [schema-markup](site/.agents/skills/schema-markup/): `kostja94/marketing-skills`, schema.org authoring
- [geo-llmstxt](site/.agents/skills/geo-llmstxt/): `zubair-trabzada/geo-seo-claude`, llms.txt analysis and generation
- [seo-technical](site/.agents/skills/seo-technical/): `agricidaniel/claude-seo`, technical SEO
- [web-design-guidelines](site/.agents/skills/web-design-guidelines/): `vercel-labs/agent-skills`, web design and UX guidelines from Vercel Engineering (installed 2026-10-26)
- [seo-audit](site/.agents/skills/seo-audit/): `coreyhaines31/marketingskills`, SEO audits and fixes (installed 2026-10-26)
- [web-quality-audit](site/.agents/skills/web-quality-audit/): `addyosmani/web-quality-skills`, web quality audits from the Google Chrome team (installed 2026-10-26)
- [preact](site/.agents/skills/preact/): `j4flmao/agent-skills`, Preact components, signals, and compat for the chat widget panel (installed 2026-12-18)

Decap CMS skill: selected, not yet installed. Its install id could not be confirmed (the registry page body was truncated); confirm the id on the Agent Skill Exchange page for Decap CMS before installing.
MCP servers: netlify (connected), n8n (connected), @playwright/mcp (recommended), chrome-devtools-mcp (recommended), Screaming Frog SEO Spider MCP (recommended), Jotform MCP Server (recommended), @mseep/lighthouse-mcp (recommended). Connecting them is a config step in your MCP settings, not a repo change.

## Context files

- [site/AGENTS.md](site/AGENTS.md): the Astro site: commands, conventions, and the invariants that protect the Google index.
