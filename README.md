<h1 align="center">
  <a href="https://ngmd.erkamyaman.dev" target="_blank" rel="noopener noreferrer">
    <img src="https://ngmd.erkamyaman.dev/logo-mark.svg" alt="" height="72" align="absmiddle" />
  </a>
  &nbsp;NgMd
</h1>

<p align="center">
  Angular docs starter. Drop a markdown file, get a route.
</p>

<p align="center">
  <a href="https://ngmd.erkamyaman.dev" target="_blank" rel="noopener noreferrer">Live demo</a>
  &nbsp;·&nbsp;
  <a href="https://www.npmjs.com/package/create-ngmd" target="_blank" rel="noopener noreferrer">npm</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/erkamyaman/ngmd" target="_blank" rel="noopener noreferrer">GitHub</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/create-ngmd" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/npm/v/create-ngmd.svg?color=d946ef" alt="npm version" /></a>
  <a href="https://github.com/erkamyaman/ngmd/blob/main/LICENSE" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/npm/l/create-ngmd.svg?color=d946ef" alt="MIT licence" /></a>
</p>

---

Modern stack (Vite 8, Angular 22, Tailwind v4, Shiki), full docs-site frame (sidebar, command palette, TOC, prev/next, edit-on-github, sitemap, link guards), and a build-time pipeline that catches broken anchors before you ship.

> [!IMPORTANT]
> **No crypto token.** This project has no coin or token, and never will. Any token using its name or mine (for example on pump.fun) is not mine: I did not create it, I don't endorse it, and I take no money from it. Don't buy it.

## Try it

```bash
pnpm create ngmd@latest my-docs
cd my-docs
pnpm install
pnpm run dev
```

`npm create ngmd@latest`, `yarn create ngmd`, and `bun create ngmd` all work too.

### Inside an Nx workspace

Run the same command anywhere inside an Nx workspace. `create-ngmd` finds `nx.json` and adds the site as an Nx app in `apps/<name>`, with a `project.json` that uses the AnalogJS executors and its dependencies added to the root `package.json`:

```bash
pnpm create ngmd@latest docs   # writes apps/docs
pnpm install
pnpm nx serve docs
```

Use `--directory <dir>` for another folder and `--no-nx` for a standalone project. Details in [Nx Monorepos](https://ngmd.erkamyaman.dev/stack/nx).

## Authoring model

Two patterns, pick per page. **Prose pages** are markdown files under `src/content/`. Drop `theming.md` under `src/content/concepts/` and `/concepts/theming` resolves to it; one catch-all route handles every prose page. Sidebar, TOC, prev/next, and edit-on-github derive from `ngmd.config.ts` and `git log`. **Component pages** compose Angular components in `.page.ts` directly using NgMd's seventeen authoring components (callout, alert, card, card-grid, tabs, tab, pill-row, pill, workflow, step, hero, code-block, accordion, accordion-item, badge, video, image). Sixteen of them also render inline in markdown via Custom Elements; code-block uses fenced ` ``` ` blocks instead.

The fork: prose in markdown, authoring components in TypeScript. The dual-pipeline approach where you write `<docs-callout>` inside `.md` was explored and rejected (see [PLAN.md](./PLAN.md)).

## What's in the box

Site frame, palette, prev/next footer, edit-on-github, heading anchors, shiki dual-theme, fuchsia accent. Build-time link guards, sitemap, page-meta plugin. Relative `.md` links (`[Theming](./theming.md)`) that work on GitHub and on the site. Page title, description and social tags filled from `ngmd.config.ts`. Authoring components and code-fence affordances (`*Keyword` auto-linking, ` ```ts file="..." ` imports, group tabs, line highlighting). [Agent skills](https://ngmd.erkamyaman.dev/ai/agent-skills) for Claude Code / Gemini CLI / Antigravity so coding agents already know the conventions.

Full feature list and live demos at <a href="https://ngmd.erkamyaman.dev" target="_blank" rel="noopener noreferrer">ngmd.erkamyaman.dev</a>.

## Stack

| Tool                                                                                        | Role                                             |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| <a href="https://angular.dev" target="_blank" rel="noopener noreferrer">Angular</a> (v22)   | Framework                                        |
| <a href="https://analogjs.org" target="_blank" rel="noopener noreferrer">AnalogJS</a>       | File-based routing, SSR/SSG, content collections |
| <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer">Tailwind v4</a> | Styling                                          |
| <a href="https://shiki.style" target="_blank" rel="noopener noreferrer">Shiki</a>           | Code highlighting                                |
| <a href="https://marked.js.org" target="_blank" rel="noopener noreferrer">Marked</a>        | Markdown parsing                                 |

## Deploy

`pnpm run build` produces a static + SSR bundle under `dist/`. Deploy to Vercel, Netlify, or any node host. Sitemap and `robots.txt` land in `dist/analog/public/` automatically. Update `site.url` in `ngmd.config.ts` to your live origin so the sitemap and the Open Graph tags reference the right URL. Served from a sub-path such as a GitHub Pages project site? Set `site.base: '/repo/'` (or `NGMD_BASE=/repo/` at build time).

## Status

v0. Core (markdown rendering, theming, navigation, site frame, authoring components, build pipeline), Cmd+K search with an opt-in Algolia adapter, a version switcher, and an API reference scaffold are in place. The path to 1.0 is in [ROADMAP.md](./ROADMAP.md).

## Prior art

The [Angular documentation site](https://angular.dev/), [VitePress](https://vitepress.dev/), [Starlight](https://starlight.astro.build/), [Nextra](https://nextra.site/) and [Docusaurus](https://docusaurus.io/) informed our [feature backlog](BACKLOG.md). We looked at how those projects handle navigation, code examples and Markdown. The [design notes](PLAN.md) explain why NgMd keeps prose in Markdown and interactive examples in Angular components.

## Community

- [Get help](https://ngmd.erkamyaman.dev/help/get-help) — issues, discussions, paid support
- [Contribute](https://ngmd.erkamyaman.dev/help/contribute) — guidelines and where to start, full notes in [CONTRIBUTING.md](./CONTRIBUTING.md)
- [Sponsor](https://ngmd.erkamyaman.dev/help/sponsor) — back the project on GitHub Sponsors

## License

MIT © 2026, Kam (<a href="https://github.com/erkamyaman" target="_blank" rel="noopener noreferrer">@erkamyaman</a>)
