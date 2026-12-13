import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { sideProjects } from "@/data/side-projects";
import { sideProjectCardsHtml } from "@/data/side-project-cards";

const read = (path: string) => readFileSync(resolve(path), "utf8");
const template = read("src/routes/index.tsx").match(/const html = `([\s\S]*?)`;/)?.[1];
const scripts = ["content.js", "projects.js", "app.js"]
  .map((name) => read(`public/site/${name}`))
  .join("\n");
const browsers: JSDOM[] = [];

function openHomepage() {
  if (!template) throw new Error("Homepage markup is missing");
  const html = template
    .replace("<!--SIDE_PROJECT_COUNT-->", String(sideProjects.length))
    .replace("<!--SIDE_PROJECT_CARDS-->", () => sideProjectCardsHtml(sideProjects));
  const browser = new JSDOM(html, {
    url: "https://portfolio.example/",
    runScripts: "outside-only",
  });
  browsers.push(browser);
  const { window } = browser;
  window.matchMedia = vi.fn().mockReturnValue({ matches: false });
  window.requestAnimationFrame = () => 1;
  window.setInterval = vi.fn().mockReturnValue(1);
  window.scrollTo = vi.fn();
  window.HTMLElement.prototype.scrollIntoView = vi.fn();
  Object.assign(window, {
    IntersectionObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  });
  window.eval(scripts);
  const { document } = window;
  const find = <T extends Element>(selector: string) => {
    const element = document.querySelector<T>(selector);
    if (!element) throw new Error(`${selector} is missing`);
    return element;
  };
  return {
    window,
    document,
    sideTab: find<HTMLButtonElement>("#pgTabSide"),
    dataTab: find<HTMLButtonElement>("#pgTabData"),
    sidePanel: find<HTMLElement>("#pgPanelSide"),
    dataPanel: find<HTMLElement>("#pgPanelData"),
  };
}

afterEach(() => {
  browsers.splice(0).forEach((browser) => browser.window.close());
});

describe("Visitors can switch the Playground between Side Projects and Questions in Data", () => {
  it("A visitor arriving at the Playground sees Side Projects first", () => {
    const page = openHomepage();
    expect(page.sideTab.getAttribute("aria-selected")).toBe("true");
    expect(page.sideTab.textContent).toContain(`Side Projects (${sideProjects.length})`);
    expect(page.sidePanel.hidden).toBe(false);
    expect(page.dataPanel.hidden).toBe(true);
    const names = [...page.sidePanel.querySelectorAll(".sp-name")].map((el) => el.textContent);
    expect(names).toEqual(sideProjects.map((project) => project.name));
  });

  it("A visitor who picks Questions in Data sees the three dashboards and their links", () => {
    const page = openHomepage();
    page.dataTab.click();
    expect(page.dataTab.getAttribute("aria-selected")).toBe("true");
    expect(page.sideTab.getAttribute("aria-selected")).toBe("false");
    expect(page.dataPanel.hidden).toBe(false);
    expect(page.sidePanel.hidden).toBe(true);
    const links = [...page.dataPanel.querySelectorAll<HTMLAnchorElement>("a.pg-card")];
    expect(links.map((link) => link.href)).toEqual([
      "https://aiskill-heatmap.nate-4f6.workers.dev/",
      "https://junior-data-scientist.netlify.app/",
      "https://city-explorer-dashboard.netlify.app/",
    ]);
    expect(page.dataTab.textContent).toContain("Questions in Data (3)");
  });

  it("A visitor can switch back to Side Projects after viewing the dashboards", () => {
    const page = openHomepage();
    page.dataTab.click();
    page.sideTab.click();
    expect(page.sidePanel.hidden).toBe(false);
    expect(page.dataPanel.hidden).toBe(true);
  });

  it("A keyboard user moves between the two views with the arrow keys", () => {
    const page = openHomepage();
    const press = (target: HTMLElement, key: string) =>
      target.dispatchEvent(new page.window.KeyboardEvent("keydown", { key, bubbles: true }));
    press(page.sideTab, "ArrowRight");
    expect(page.dataPanel.hidden).toBe(false);
    expect(page.document.activeElement).toBe(page.dataTab);
    expect(page.sideTab.tabIndex).toBe(-1);
    press(page.dataTab, "ArrowLeft");
    expect(page.sidePanel.hidden).toBe(false);
    expect(page.document.activeElement).toBe(page.sideTab);
  });

  it("Each side project card opens its live app in a new tab and links to its details", () => {
    const page = openHomepage();
    const cards = [...page.sidePanel.querySelectorAll(".sp-card")];
    expect(cards).toHaveLength(sideProjects.length);
    cards.forEach((card, index) => {
      const project = sideProjects[index];
      if (!project) throw new Error("Card without a project");
      const [launch, details] = [...card.querySelectorAll<HTMLAnchorElement>("a")];
      expect(launch?.getAttribute("href")).toBe(project.url);
      expect(launch?.target).toBe("_blank");
      expect(launch?.rel).toBe("noopener noreferrer");
      expect(details?.getAttribute("href")).toBe(`/side-projects#${project.slug}`);
    });
  });

  it("Project text containing markup is shown as text, never run as code", () => {
    const first = sideProjects[0];
    if (!first) throw new Error("No side projects");
    const html = sideProjectCardsHtml([
      { ...first, name: '<img src=x onerror="alert(1)">', url: "javascript:alert(1)" },
    ]);
    const { document } = new JSDOM(`<ul>${html}</ul>`).window;
    expect(document.querySelectorAll("img")).toHaveLength(1);
    expect(document.querySelector(".sp-name")?.textContent).toBe('<img src=x onerror="alert(1)">');
    expect(document.querySelector(".sp-launch")?.getAttribute("href")).toBe("#");
  });
});
