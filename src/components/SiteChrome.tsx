import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

/**
 * Shared header, mobile menu and footer for native React pages. They mirror the
 * homepage's legacy markup and use the same /site/styles.css classes.
 */

const CV_URL = "/site/cv.pdf";

type SiteLink = { href: string; label: string; external?: boolean };

const navLinks: SiteLink[] = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/#playground", label: "Playground" },
  { href: CV_URL, label: "CV", external: true },
  { href: "/#contact", label: "Contact" },
];

const menuLinks: SiteLink[] = [
  { href: "/about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#playground", label: "Playground" },
  { href: CV_URL, label: "CV", external: true },
  { href: "/#contact", label: "Contact" },
];

const footerLinks: SiteLink[] = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/side-projects", label: "Side Projects" },
  { href: "/#playground", label: "Playground" },
  { href: CV_URL, label: "CV", external: true },
  { href: "/#contact", label: "Contact" },
];

const elsewhere: SiteLink[] = [
  { href: "https://www.linkedin.com/in/nethansu/", label: "LinkedIn" },
  { href: "https://substack.com/@natewashere26", label: "Substack" },
  { href: "https://github.com/theoriginalnatewashere", label: "GitHub" },
];

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

function BrandMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <path d="M7 24V8h4l10 13.2V8h4v16h-4L11 10.8V24z" />
      <rect x="26.5" y="21" width="3.5" height="3.5" fill="#ff4d00" />
    </svg>
  );
}

export function SiteHeader({ currentPath }: { currentPath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  return (
    <>
      <nav id="nav" className="solid" aria-label="Main">
        <div className="container nav-in">
          <a className="brand" href="/" aria-label="Natewashere — home">
            <BrandMark />
            <span>
              <b>
                NATEWASHERE<i className="h-o">.</i>
              </b>
              <br />
              <small>PORTFOLIO</small>
            </span>
          </a>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={link.href === currentPath ? "page" : undefined}
                {...(link.external ? newTab : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="nav-right">
            <ThemeToggle />
            <a className="btn btn-orange btn-sm" href="/#contact">
              Get in Touch <ArrowRight />
            </a>
            <button id="menuBtn" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu />
            </button>
          </div>
        </div>
      </nav>

      <div id="menu" aria-hidden={!menuOpen}>
        <button id="menuClose" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
          <X />
        </button>
        {menuLinks.map((link, index) => (
          <a
            className="m-link"
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            {...(link.external ? newTab : {})}
          >
            <i>{String(index + 1).padStart(2, "0")}</i>
            {link.label}
          </a>
        ))}
        <div className="menu-foot">
          <span>NATEWASHERE — PORTFOLIO</span>
          <span>WORK FIRST, ALWAYS</span>
          <span>HELLO@NATEWASHERE.COM</span>
        </div>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-mark" aria-hidden="true">
        NATEWASHERE
      </div>
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <a className="brand" href="/">
              <BrandMark size={22} />
              <span>
                <b style={{ fontSize: "1.05rem" }}>
                  NATEWASHERE<i className="h-o">.</i>
                </b>
                <br />
                <small>NETHAN SUPAKITCHUMNAN</small>
              </span>
            </a>
            <p>Portfolio of Nethan Supakitchumnan — designer and builder. Work first, always.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...(link.external ? newTab : {})}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <ul>
              {elsewhere.map((link) => (
                <li key={link.href}>
                  <a href={link.href} {...newTab}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Status</h4>
            <ul>
              <li>Ready to collaborate</li>
              <li>Work first, always</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} NATEWASHERE — NETHAN SUPAKITCHUMNAN</span>
          <span>DESIGNED &amp; BUILT BY NATE</span>
        </div>
      </div>
    </footer>
  );
}
