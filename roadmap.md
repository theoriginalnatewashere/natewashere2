# Light and dark navigation toggle
- [x] Added shared SVG toggle, light defaults, pre-paint restoration, and saved preferences.
- [x] Applied global theme variables while preserving the mosaic and page layouts.
- [x] Verified both themes, reload persistence, About/project navigation, and no overflow or page errors at 1576/768/390/320px; sampled text contrast exceeds 4.5:1. Eleven focused tests pass and automatic build reports build OK.

# Shared project navigation
- [x] Reproduced the global nav selector collision blocking ALL WORK and overlapping the header.
- [x] Scoped fixed positioning to the global header; stabilized hash return scrolling and hidden-homepage canvas recovery.
- [x] Verified all four projects, both return links, direct loads, next/previous, browser back/forward, accordion, and header/menu links at 1280, 768, 390, and 320px without overflow or runtime errors.
- [x] Dedicated navigation tests: 5 passed; automatic production build: build OK. Existing index routing test still fails in its document-rendering harness; not-found test passes.
# Selected Work content refinement
- [x] Verify existing project evidence and isolate homepage-only copy and ordering.
- [x] Update introduction, descriptions, titles, skills, and four metadata fields without styling changes.
- [x] Verified expanded rows, previews, all four original destinations and returns, and layouts at 320/390/664/768/1024/1440px; navigation tests pass and automatic build reports build OK. Kept unpublished.
