/**
 * Single source of truth for the Side Projects shown in the homepage Playground
 * and on /side-projects. Every statement here was checked against the live app
 * or its source on 13 Dec 2026; leave a field out rather than guess.
 *
 * Screenshots are captures of the live apps. To replace one, overwrite the file
 * in public/site/img/side-projects/ (keep the name) and update width/height here.
 */

export type SideProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type SideProject = {
  /** URL-safe id; also the anchor on /side-projects and a future route segment. */
  slug: string;
  name: string;
  /** Short category label shown on the dedicated page. */
  kind: string;
  /** Release status that has been verified. */
  status: string;
  /** One-sentence value proposition. */
  tagline: string;
  /** Live application address. */
  url: string;
  motivation: string;
  capabilities: string[];
  /** The owner's role. Optional: shown only once provided. */
  contribution?: string;
  stack: string[];
  images: { desktop: SideProjectImage; mobile: SideProjectImage };
};

const IMG = "/site/img/side-projects";

export const sideProjects: SideProject[] = [
  {
    slug: "go-neighbours",
    name: "Go Neighbours",
    kind: "Local community platform",
    status: "Live",
    tagline:
      "A local community platform for asking for help, sharing things and getting to know the people living around you.",
    url: "https://go-neighbours.nate-4f6.workers.dev",
    motivation:
      "Neighbourhoods are full of people, skills and things to share, yet many of us barely know the people living a few doors away. Go Neighbours is built to make local communities more connected and more helpful.",
    capabilities: [
      "Requests and offers for help, tools and things to share",
      "Direct messaging between neighbours",
      "Address verification before joining a neighbourhood",
      "A public directory of active neighbourhoods",
      "Installable on a phone as an app",
    ],
    contribution:
      "Product design, UX research, community interaction design, prototyping and application development.",
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Supabase"],
    images: {
      desktop: {
        src: `${IMG}/go-neighbours-desktop.webp`,
        width: 1440,
        height: 900,
        alt: "Go Neighbours landing page with the headline “Your neighbourhood, a little closer.” beside a phone showing the app’s welcome screen.",
      },
      mobile: {
        src: `${IMG}/go-neighbours-mobile.webp`,
        width: 780,
        height: 1688,
        alt: "Go Neighbours landing page on a phone.",
      },
    },
  },
  {
    slug: "h2o-map",
    name: "H2O Map",
    kind: "Community water map",
    status: "Live",
    tagline:
      "A community map of reverse osmosis water dispensers, with pH and TDS readings reported by neighbours.",
    url: "https://h2o-map.nate-4f6.workers.dev",
    motivation:
      "H2O Map lets a community record where reverse osmosis water dispensers are and share pH and TDS readings, so anyone can see when a machine was last checked. Readings are for general screening only and cannot confirm water safety.",
    capabilities: [
      "Map of dispensers marked as recently reported, needing a test, unreported or out of service",
      "Search by name or address",
      "Add a dispenser and submit a pH and TDS reading",
      "A list of community-added machines with their latest reading",
      "Available in English and Thai",
    ],
    contribution:
      "Product design, geospatial data exploration, interactive mapping, data visualization and application development.",
    stack: [
      "React",
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS",
      "Leaflet",
      "OpenStreetMap",
      "Supabase",
    ],
    images: {
      desktop: {
        src: `${IMG}/h2o-map-desktop.webp`,
        width: 1440,
        height: 900,
        alt: "H2O Map showing a street map with dispenser markers, a search field and the Map, Dispensers, Report and Profile tabs.",
      },
      mobile: {
        src: `${IMG}/h2o-map-mobile.webp`,
        width: 780,
        height: 1688,
        alt: "H2O Map on a phone, with the map and a legend of report statuses.",
      },
    },
  },
  {
    slug: "mixoai",
    name: "MixoAI",
    kind: "Conversational cocktail companion",
    status: "Live",
    tagline:
      "A conversational cocktail companion that helps guests at bars, hotels and restaurants discover a drink by talking about their taste.",
    url: "https://mixoai.app",
    motivation:
      "Most menus ask guests to choose from a list. MixoAI starts with a conversation about taste and occasion instead, informed by the venue’s own offering, and leaves the drink itself to the bartender.",
    capabilities: [
      "Conversation-led cocktail suggestions for guests",
      "Recommendations drawn from each venue’s own drinks and availability",
      "Guest access through QR codes for each location in a venue",
      "Staff tools for cocktails, inventory, promotions and guest requests",
      "Available in English and Thai",
    ],
    contribution:
      "AI product design, conversational UX, recommendation experience design, prototyping and application development.",
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Supabase", "AI SDK"],
    images: {
      desktop: {
        src: `${IMG}/mixoai-desktop.webp`,
        width: 1440,
        height: 900,
        alt: "MixoAI landing page with the headline “A drink is just the beginning.” and a sample conversation suggesting a French 75.",
      },
      mobile: {
        src: `${IMG}/mixoai-mobile.webp`,
        width: 780,
        height: 1688,
        alt: "MixoAI landing page on a phone.",
      },
    },
  },
];
