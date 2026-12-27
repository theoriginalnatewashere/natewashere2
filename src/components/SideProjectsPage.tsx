import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { EasterEggHunt } from "@/components/EasterEggHunt";
import type { SideProject } from "@/data/side-projects";

const number = (index: number) => String(index + 1).padStart(2, "0");

function ProductSection({ project, index }: { project: SideProject; index: number }) {
  const { desktop, mobile } = project.images;
  const headingId = `${project.slug}-title`;
  // The first screenshot can sit in the first screen on tall displays; the rest load as they near.
  const loading = index === 0 ? "eager" : "lazy";

  return (
    <section className="sp-product" id={project.slug} aria-labelledby={headingId}>
      <div className={`container sp-split${index % 2 === 1 ? " is-flipped" : ""}`}>
        <div className="sp-shots">
          <figure className="sp-shot">
            <img
              src={desktop.src}
              alt={desktop.alt}
              width={desktop.width}
              height={desktop.height}
              loading={loading}
              decoding="async"
            />
          </figure>
          <figure className="sp-shot">
            <img
              src={mobile.src}
              alt={mobile.alt}
              width={mobile.width}
              height={mobile.height}
              loading={loading}
              decoding="async"
            />
          </figure>
        </div>

        <div className="sp-info">
          <div className="kicker">
            <b>{number(index)}</b> {project.kind}
          </div>
          <h2 className="display sp-h2" id={headingId}>
            {project.name}
          </h2>
          <p className="sp-status">
            <i aria-hidden="true" />
            {project.status}
          </p>
          <p className="sp-lede">{project.tagline}</p>

          <div className="sp-block">
            <h3>Why it exists</h3>
            <p>{project.motivation}</p>
          </div>
          <div className="sp-block">
            <h3>Key capabilities</h3>
            <ul>
              {project.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </div>
          {project.contribution ? (
            <div className="sp-block">
              <h3>My contribution</h3>
              <p>{project.contribution}</p>
            </div>
          ) : null}
          <div className="sp-block">
            <h3>Built with</h3>
            <p className="sp-stack">{project.stack.join(" · ")}</p>
          </div>

          <div className="sp-actions">
            <a
              className="btn btn-orange"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Launch ${project.name} (opens in a new tab)`}
            >
              Launch {project.name} <ArrowUpRight aria-hidden="true" />
            </a>
            <span className="sp-url">{project.url.replace(/^https:\/\//, "")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SideProjectsPage({ projects }: { projects: SideProject[] }) {
  return (
    <div className="sp-page">
      <SiteHeader />

      <main>
        <header className="ab-hero">
          <div className="container">
            <a className="pp-backlink" href="/#playground">
              ← BACK TO PLAYGROUND
            </a>
            <div className="kicker">
              <b>00</b> SIDE PROJECTS
            </div>
            <h1 className="display ab-title">
              INDEPENDENT <em>PRODUCTS.</em>
            </h1>
            <p className="ab-lede">
              {projects.length === 3 ? "Three" : projects.length} standalone applications, each live
              and open to try.
            </p>
            <p className="ab-intro">
              These sit apart from the case studies in Selected Work: they are products rather than
              studies, shown here with what each one is for, what it does and what it is built with.
            </p>

            <nav className="sp-jump" aria-labelledby="sp-jump-title">
              <h2 id="sp-jump-title">Jump to</h2>
              <ul>
                {projects.map((project, index) => (
                  <li key={project.slug}>
                    <a href={`#${project.slug}`}>
                      <b>{number(index)}</b>
                      {project.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        {projects.map((project, index) => (
          <ProductSection key={project.slug} project={project} index={index} />
        ))}

        <section className="ab-cta">
          <div className="container">
            <div className="kicker">
              <b>{number(projects.length)}</b> NEXT
            </div>
            <h2 className="display ab-cta-t">
              KEEP <em>EXPLORING.</em>
            </h2>
            <div className="ab-cta-row">
              <a className="btn btn-orange" href="/#work">
                Explore Selected Work <ArrowDown aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href="/#playground">
                Back to Playground <ArrowRight aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href="/#contact">
                Get in Touch <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <EasterEggHunt />
    </div>
  );
}
