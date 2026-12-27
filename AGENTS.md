<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Deployment
- Cloudflare Pages target: Nitro preset `cloudflare-pages` in vite.config.ts emits `dist/` with `_worker.js`; pages render in the Worker at request time, no TanStack prerender (the prerender step breaks with this preset).
- Site images live in `public/site/img/`, not Lovable-hosted asset URLs — they must ship inside the static output for non-Lovable hosts.
- /about is a native React route that renders its own nav/footer markup with the shared /site/styles.css classes; the legacy /site/*.js scripts run only on the homepage, so links from /about point to /#section anchors.
- About cross-browser typography corrections must be scoped to `.about-page`; use font-relative reading widths and shrink-safe grid tracks without changing shared portfolio styles.
- Scope fixed header positioning to `#nav`, never the `nav` element; project navigation stays in document flow, and legacy hash returns scroll only after the homepage is visible.

- Keep Selected Work editorial overrides separate from shared project data so homepage copy and ordering never change case studies, hero slides, or project navigation.
- Initialize the theme in the document head; render the shared toggle directly in native navigation and portal it only into legacy HTML, preventing first-paint flashing and hydration races without changing routing.
- Theme portfolio surfaces through shared CSS variables; keep the mosaic hero's original dark foreground palette scoped to the hero so imagery remains unchanged and readable.
- Side-project facts live only in `src/data/side-projects.ts`; the homepage injects escaped cards through comment markers in its legacy HTML and `/side-projects` renders the same data, so nothing is copied into `public/site/*.js`.
- Keep the homepage `const html` literal free of `${}` interpolation (tests and the legacy scripts read it as plain markup); add dynamic content by replacing a comment marker into `pageHtml`.
- New native React pages use `SiteChrome` for header, menu and footer; the footer Explore list is repeated in `index.tsx`, `about.tsx` and `SiteChrome.tsx`, so change all three together.
- Mount EasterEggHunt inside each content page, not the root; this waits for native page hydration before adding portals, with progress shared through the original storage key.
