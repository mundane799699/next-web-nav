# AGENTS.md

## Stack & Runtime

- Next.js 16 (App Router, React 19, Tailwind CSS, shadcn/ui) deployed to Cloudflare Pages (`wrangler.toml`, `@cloudflare/next-on-pages`).
- Avoid Node.js-only APIs in `app/`, `components/`, `config/`, and `lib/` (Node APIs are fine in `scripts/`).
- Do not edit or commit unrelated changes to auto-generated `next-env.d.ts` (`next build` and `next dev` toggle its route types import).

## Verification

- Before finishing changes, run `pnpm typecheck`, `pnpm build`, and `pnpm exec prettier --check <changed-files>` (or `pnpm format:write` to format).
- Keep `pnpm pages:deploy` manual unless explicitly requested.

## Navigation Data & Site Ingestion

- Types live in `types/nav.ts`; site config, ordered `navSections`, and precomputed indexes (`navCategories`, `getCategoryById`, `getSectionIdByCategoryId`) live in `config/site.ts`; per-section data lives in `config/nav/*.ts`.
- Use `NavLeafSection` (`items`) for standalone top-level menus and `NavGroupSection` (`children`) for two-level accordion groups. All section/category `id`s must be unique kebab-case slugs and must not collide with reserved DOM anchors (`"main"`, `"contact"`).
- When adding a new top-level Lucide icon, register it in both `NAV_ICON_NAMES` (`types/nav.ts`) and `groupIcons` (`components/sidebar.tsx`).
- Prefer `pnpm add-site <url> [--to <categoryId>]` to fetch metadata, check duplicates, save icons to `public/icons/`, and insert formatted entries (see `docs/add-site-guide.md`). Every `icon` path must exist under `public/icons/`.

## Outbound Links & SEO

- Route external navigation links through `lib/outbound-link.ts` (`getOutboundLinkProps` / `buildOutboundHref`) instead of manually appending `utm_source` in `config/nav/*.ts`.
- Never add `noreferrer` to outbound navigation links (preserve `Referer`). Use `rel: "sponsored"` for affiliate/paid links (plus `utm: false` for invite-code or hash-routed URLs) and `rel: "nofollow"` for unendorsed shops/VPN/forum links.

## Commits

- Commit messages: `type(scope): summary` (`feat`, `fix`, `chore`, `docs`, `refactor`).
