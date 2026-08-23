# AGENTS.md

## Project Context: Kenko Salud

**Kenko Salud** is a refactor and modernization of [Savia Salud EPS](https://www.saviasaludeps.com/sitioweb/), an existing Colombian healthcare provider website. The goal is to rebuild the experience with a modern, friendly, and more accessible interface that works well for a wide range of users — including elderly patients, people with limited digital literacy, and users with accessibility needs.

### Purpose

Reduce visual and informational clutter from the original site, simplifying content so it's easier to browse, navigate, and interact with.

### Goals

- Simplify the information architecture and content hierarchy
- Reduce visual noise — clean layouts, clear typography, purposeful use of color
- Improve accessibility (proper contrast, readable font sizes, keyboard navigation, screen-reader-friendly markup)
- Modernize the visual design while preserving the trust and clarity expected from a healthcare platform
- Streamline key interactions (appointment scheduling, service lookup, contact forms, etc.)

### Design Principles

- **Clarity over decoration** — every element should serve a clear purpose
- **Mobile-first and responsive** — most users will access this from a phone
- **Low cognitive load** — favor one primary action per screen/section
- **Accessible by default** — follow WCAG guidelines where feasible

### Reference

Original site (for content and functionality comparison): https://www.saviasaludeps.com/sitioweb/

### Notes for AI Agents

When working on this project, prioritize simplicity, accessibility, and clarity over visual complexity. Consult the reference site to understand which content and features need to be preserved versus simplified or removed. Avoid adding decorative complexity that doesn't improve usability.

## Workspace

- This is a pnpm 11.22.0/Turborepo workspace. Use Node `>=24.19.0` and pnpm; `.npmrc` enforces the engine, strict peer dependencies, exact dependency versions, and disables automatic peer installation.
- Workspace globs are `apps/*` and `packages/*`. The current directory and package names are intentional: `apps/portal` is `@repo/portal`, `apps/public-web` is `@repo/public-web`, `packages/ui` is `@repo/ui`, and `packages/config` is `@repo/config`. Do not substitute older or guessed app names.
- `packages/ui` is the shared React/CSS package. Its public subpath exports cover `components/*`, `hooks/*`, `lib/*`, and `globals.css`; both apps import the shared stylesheet through `@repo/ui/globals.css`.
- `packages/config` owns the shared ESLint, Prettier, TypeScript, Tailwind, and Vitest configuration. Keep app/package config aligned with those shared exports instead of duplicating settings.

## Commands

- Install dependencies with `pnpm install` from the repository root.
- Run all available workspace tasks with `pnpm build`, `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format`, or `pnpm format:check`.
- Run one package task with `pnpm --filter @repo/portal <script>` or `pnpm --filter @repo/public-web <script>`. Use `pnpm --filter @repo/config <script>` for the config package and `pnpm --filter @repo/ui format:check` for the UI package; those packages do not define every root task.
- Vitest is configured with `passWithNoTests: true` and discovers only `src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,jsx,tsx}`. Put tests under the package's `src/` tree and pass a focused path after `--`, for example `pnpm --filter @repo/public-web test -- src/foo.test.ts`.
- App lint scripts fail on any warning (`--max-warnings 0`). The shared formatter uses a 100-character width, semicolons, double quotes, trailing commas, and the Tailwind Prettier plugin; use the package `format:check` script rather than an ad hoc formatter command.
- The current `pnpm lint` is blocked in `@repo/portal` because `typescript-eslint@8.67.0` does not support its configured TypeScript `7.0.2`; do not disable lint checks to work around this dependency mismatch.

## App Boundaries

- `apps/portal` is the Next.js 16 app-router app. Its route/entrypoint directory is `apps/portal/app`, its `@/*` TypeScript alias resolves from that app root, and it currently contains only the placeholder and global CSS. Do not assume pages or backend integration already exist.
- `apps/public-web` is the Astro 7 app. Routes belong in `apps/public-web/src/pages`, with layouts/components/styles alongside it. Tailwind v4 is wired as the Vite plugin in `astro.config.mjs`; there is no legacy Tailwind config file.
- Before changing Astro APIs or integrations, follow `apps/public-web/AGENT.md` and consult the configured official `astro-docs` MCP. That file also requires preferring native Astro features and validating changes without disabling checks.
- Generated/build directories such as `.next`, `.astro`, `dist`, `build`, `out`, `.turbo`, coverage, and `*.tsbuildinfo` are ignored; do not edit or commit them.
