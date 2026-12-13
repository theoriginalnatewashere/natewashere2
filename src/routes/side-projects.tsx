import { createFileRoute } from "@tanstack/react-router";
import { SideProjectsPage } from "@/components/SideProjectsPage";
import { sideProjects } from "@/data/side-projects";

const PAGE_URL = "https://natewashere2.lovable.app/side-projects";
const names = sideProjects.map((project) => project.name);
const nameList =
  names.length > 1
    ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1] ?? ""}`
    : names.join("");
const description = `Independent products by Nethan Supakitchumnan: ${nameList}. What each one is for, what it does and where to try it.`;

export const Route = createFileRoute("/side-projects")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Side Projects — Nethan Supakitchumnan · NATEWASHERE" },
      { name: "description", content: description },
      { property: "og:title", content: "Side Projects — Nethan Supakitchumnan" },
      {
        property: "og:description",
        content: `${nameList}: independent products, live and open to try.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: "/site/styles.css" },
    ],
  }),
  component: SideProjectsRoute,
});

function SideProjectsRoute() {
  return <SideProjectsPage projects={sideProjects} />;
}
