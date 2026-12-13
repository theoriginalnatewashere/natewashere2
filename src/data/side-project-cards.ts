import type { SideProject } from "./side-projects";

/**
 * Serializes side-project data into the homepage's legacy HTML string.
 * Every value is escaped and links are restricted to https:// or site-relative
 * paths, so editing the data can never inject markup or script into the page.
 */

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "`": "&#96;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"'`]/g, (char) => ESCAPES[char] ?? char);
}

export function safeHref(value: string): string {
  const isSafe = /^https:\/\/[^\s]+$/i.test(value) || /^\/(?!\/)[^\s]*$/.test(value);
  return isSafe ? escapeHtml(value) : "#";
}

export function sideProjectCardsHtml(projects: SideProject[]): string {
  return projects
    .map((project) => {
      const name = escapeHtml(project.name);
      const slug = escapeHtml(project.slug);
      const image = project.images.desktop;
      return `
      <li class="sp-card">
        <div class="sp-media"><img src="${safeHref(image.src)}" alt="${escapeHtml(image.alt)}" width="${Number(image.width)}" height="${Number(image.height)}" loading="lazy" decoding="async"></div>
        <div class="sp-body">
          <div class="sp-top"><h3 class="sp-name">${name}</h3><span class="sp-status"><i aria-hidden="true"></i>${escapeHtml(project.status)}</span></div>
          <p class="sp-tag">${escapeHtml(project.tagline)}</p>
          <div class="sp-links">
            <a class="sp-link sp-launch" href="${safeHref(project.url)}" target="_blank" rel="noopener noreferrer" aria-label="Launch App: ${name} (opens in a new tab)">Launch App <span aria-hidden="true">↗</span></a>
            <a class="sp-link" href="/side-projects#${slug}" aria-label="Product Details: ${name}">Product Details <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </li>`;
    })
    .join("");
}
