/**
 * NgMd site configuration.
 *
 * Edit this file to customise navigation, site metadata, and external links.
 * Sidebar, command palette, breadcrumb, and header all read from here.
 */

import type {BadgeVariant} from './types/badge.ts';

export interface NavItem {
  label: string;
  href: string;
  /** Optional lifecycle marker rendered as a coloured chip beside the
   * sidebar label. Accepts any value from the shared `BadgeVariant` set
   * (`new`, `updated`, `alpha`, `beta`, `stable`, `deprecated`), so the
   * sidebar chip and inline `<ngmd-badge>` always stay in sync. */
  status?: BadgeVariant;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

/**
 * Lifecycle marker for a documentation version. Drives the chip rendered
 * beside the version label in the switcher and the banner shown above
 * content when this deployment isn't the current stable release.
 *
 *   - `current`: the production stable. Most visitors should land here.
 *   - `next`: the upcoming release, served from a `next.*` subdomain.
 *   - `rc`: release candidate, served from an `rc.*` subdomain.
 *   - `deprecated`: older stable that's been superseded.
 */
export type VersionStatus = 'current' | 'next' | 'rc' | 'deprecated';

export interface VersionEntry {
  /** Switcher label, e.g. `v17`, `v18`, `next`. */
  label: string;
  /** External deployment URL. NgMd follows the adev / PrimeNG model of
   *  per-version subdomains (`v17.example.com`, `next.example.com`). The
   *  live deployment renders one version of the docs; other entries link
   *  out via `<a href target="_blank">`. */
  url: string;
  /** Lifecycle marker. */
  status: VersionStatus;
}

export interface VersionsConfig {
  /** Label of the entry that represents THIS deployment. The switcher
   *  marks it as the active row (no external link), and the content
   *  banner reads its status to decide whether to nudge visitors toward
   *  the current stable. */
  self: string;
  /** Ordered list rendered in the version switcher dropdown. Newest at
   *  the top is the convention adev and PrimeNG both follow. */
  list: VersionEntry[];
}

export interface SiteConfig {
  /** Brand name shown in the header next to the logo. */
  name: string;
  /** One-liner description used in meta tags + social previews. */
  description: string;
  /** Short tagline shown after the brand in the homepage `<title>`. */
  tagline?: string;
  /** Public origin (no trailing slash). Used by sitemap.xml + robots.txt. */
  url: string;
  /** Sub-path the site is served from, for hosts like GitHub Pages project
   *  sites (`https://user.github.io/repo/` uses `'/repo/'`). Defaults to `/`.
   *  The `NGMD_BASE` environment variable overrides it, so CI can set it
   *  without editing the config. `url` stays the origin; the base is added to
   *  the sitemap, `robots.txt` and social URLs. */
  base?: string;
  /** Repository URL. Powers the GitHub icon in the header. */
  githubUrl: string;
  /** Default branch used to build GitHub blob/edit links (e.g. the
   *  "view source" link on API symbol pages). Defaults to `main` when
   *  omitted. Set this if the repo's default branch isn't `main`. */
  githubBranch?: string;
  /** Path from the repository root to this site, for sites inside a
   *  monorepo (e.g. `apps/docs`). Prefixes the file paths in GitHub edit and
   *  source links. Omit when the site is the repository root. */
  githubDir?: string;
  /** Optional community links. `discord` adds an icon to the header and a
   *  link to the footer; `sponsor` adds a "Sponsor" link to the footer. */
  links?: {
    twitter?: string;
    discord?: string;
    sponsor?: string;
  };
  /**
   * Optional Algolia DocSearch credentials. When all three are set, the
   * command palette queries Algolia instead of the bundled Orama index.
   * Requires `algoliasearch` as a runtime dep: `pnpm add algoliasearch`.
   * Leave undefined to keep the default local search.
   */
  algolia?: {
    appId: string;
    apiKey: string;
    indexName: string;
  };
}

export interface Sponsor {
  /** Display name, also used as the avatar's alt text. */
  name: string;
  /** GitHub login. Drives the avatar and the profile link. */
  login: string;
}

/**
 * Switches for the "Copy Markdown" control shown on every markdown page.
 * Each action defaults to `true`; set one to `false` to remove it.
 */
export interface PageActionsConfig {
  /** The main "Copy Markdown" button. */
  copyMarkdown?: boolean;
  /** "Copy Markdown Link" in the menu. */
  copyLink?: boolean;
  /** "Open in GitHub" in the menu. */
  github?: boolean;
  /** "Open in ChatGPT" in the menu. */
  chatgpt?: boolean;
  /** "Open in Claude" in the menu. */
  claude?: boolean;
}

export interface NgmdConfig {
  site: SiteConfig;
  /** Links rendered in the header next to the brand, in order. Internal
   *  paths route in-app; `http(s)` URLs open in a new tab. Leave undefined
   *  for no header links. */
  headerNav?: NavItem[];
  /** Actions in the "Copy Markdown" control on markdown pages: turn each on
   *  or off, or pass `false` to hide the control. All are on when omitted. */
  pageActions?: PageActionsConfig | false;
  /** Sponsors listed by `<app-sponsor-list>`. Leave undefined to render
   *  nothing. */
  sponsors?: Sponsor[];
  /** Sidebar sections, in render order. */
  nav: NavSection[];
  /**
   * Inline-link keywords. In any `.md` body, `*Keyword` resolves to a link
   * pointing at the configured URL. Unknown keywords log a warning and fall
   * back to literal `*Keyword` text. Change the URL here once, every doc
   * follows. Names may contain dots (`'slide.ng'`, `'Next.js'`); a dot that
   * ends a sentence is not part of the keyword.
   */
  keywords?: Record<string, string>;
  /**
   * Documentation version registry. When set with more than one entry, the
   * version switcher renders in the header. Each entry is a separate
   * deployment (its own URL); the live site renders one version and the
   * switcher links out to the others — the adev / PrimeNG model, no in-repo
   * historical content. Leave undefined for single-version sites.
   */
  versions?: VersionsConfig;
}

const config: NgmdConfig = {
  site: {
    name: 'NgMd',
    description:
      'Modern Angular docs-site starter built on AnalogJS, Vite, and Tailwind. Drop a markdown file, get a route.',
    tagline: 'Angular docs starter',
    url: 'https://ngmd.erkamyaman.dev',
    githubUrl: 'https://github.com/erkamyaman/ngmd',
  },

  headerNav: [
    {label: 'Docs', href: '/welcome'},
    {label: 'Help', href: '/help/get-help'},
  ],

  keywords: {
    NgMd: '/welcome',
    AnalogJS: 'https://analogjs.org',
    Angular: 'https://angular.dev',
    Tailwind: 'https://tailwindcss.com',
    Shiki: 'https://shiki.style',
    Marked: 'https://marked.js.org',
    Vite: 'https://vitejs.dev',
    VitePress: 'https://vitepress.dev',
    Starlight: 'https://starlight.astro.build',
    Docusaurus: 'https://docusaurus.io',
    Nextra: 'https://nextra.site',
    Nx: 'https://nx.dev',
  },

  nav: [
    {
      label: 'Getting Started',
      items: [
        {label: 'Introduction', href: '/welcome'},
        {label: 'Changelog', href: '/getting-started/changelog', status: 'updated'},
        {label: 'About & Credits', href: '/getting-started/about'},
      ],
    },
    {
      label: 'Core Concepts',
      items: [
        {label: 'Markdown Routes', href: '/concepts/markdown-routes'},
        {label: 'Theming', href: '/concepts/theming'},
        {label: 'Components', href: '/concepts/components', status: 'updated'},
        {label: 'Search', href: '/concepts/search', status: 'new'},
        {label: 'Showcase', href: '/concepts/showcase', status: 'updated'},
      ],
    },
    {
      label: 'AI',
      items: [{label: 'Agent Skills', href: '/ai/agent-skills', status: 'new'}],
    },
    {
      label: 'Help',
      items: [
        {label: 'Get help', href: '/help/get-help'},
        {label: 'Contribute', href: '/help/contribute'},
        {label: 'Support us', href: '/help/sponsor'},
        {label: 'Kitchen sink', href: '/help/kitchen-sink'},
      ],
    },
    {
      label: 'Stack',
      items: [
        {label: 'Overview', href: '/stack/overview'},
        {label: 'Technologies', href: '/stack/technologies'},
        {label: 'Installation', href: '/stack/installation'},
        {label: 'Nx Monorepos', href: '/stack/nx', status: 'new'},
      ],
    },
  ],

  // Versioning follows the adev / PrimeNG model: each major version is
  // its own deployment, the switcher is a flat registry of external URLs.
  // The live deployment renders one version; clicking a non-self entry
  // opens its deployment in a new tab.
  versions: {
    self: 'v0.5.2',
    list: [{label: 'v0.5.2', url: 'https://ngmd.erkamyaman.dev', status: 'current'}],
  },
};

export default config;

/** Flattened list of all nav items, useful for command palette / search. */
export const navItems = config.nav.flatMap((section) =>
  section.items.map((item) => ({
    label: item.label,
    href: item.href,
    section: section.label,
  })),
);

/** Map of last URL segment to its human label, useful for breadcrumb. */
export const navLabels = Object.fromEntries(
  config.nav.flatMap((section) =>
    section.items.map((item) => [item.href.split('/').pop() ?? '', item.label]),
  ),
);
