import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SideProjectsPage } from "@/components/SideProjectsPage";
import { sideProjects } from "@/data/side-projects";

afterEach(cleanup);

describe("Visitors can browse the side projects and open each live app", () => {
  it("A visitor sees every side project with a link that opens its live app in a new tab", () => {
    render(<SideProjectsPage projects={sideProjects} />);
    for (const project of sideProjects) {
      const section = screen.getByRole("region", { name: project.name });
      const launch = within(section).getByRole("link", {
        name: `Launch ${project.name} (opens in a new tab)`,
      });
      expect(launch).toHaveAttribute("href", project.url);
      expect(launch).toHaveAttribute("target", "_blank");
      expect(launch).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("A visitor can jump straight to any project from the top of the page", () => {
    const { container } = render(<SideProjectsPage projects={sideProjects} />);
    const jump = screen.getByRole("navigation", { name: "Jump to" });
    for (const project of sideProjects) {
      const link = within(jump).getByRole("link", { name: new RegExp(project.name) });
      expect(link).toHaveAttribute("href", `#${project.slug}`);
      expect(container.querySelector(`section#${project.slug}`)).not.toBeNull();
    }
  });

  it("A project without a confirmed contribution shows no contribution section", () => {
    const first = sideProjects[0];
    if (!first) throw new Error("No side projects");
    const { contribution: _omitted, ...unconfirmed } = first;
    render(<SideProjectsPage projects={[unconfirmed]} />);
    expect(screen.queryByRole("heading", { name: "My contribution" })).toBeNull();
  });

  it("A project with a confirmed contribution shows it", () => {
    const first = sideProjects[0];
    if (!first) throw new Error("No side projects");
    render(
      <SideProjectsPage projects={[{ ...first, contribution: "Designed the member flows." }]} />,
    );
    expect(screen.getByRole("heading", { name: "My contribution" })).toBeVisible();
    expect(screen.getByText("Designed the member flows.")).toBeVisible();
  });

  it("The footer lists Side Projects alongside the other pages", () => {
    render(<SideProjectsPage projects={sideProjects} />);
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "Side Projects" })).toHaveAttribute(
      "href",
      "/side-projects",
    );
    expect(within(footer).getByRole("link", { name: "CV" })).toHaveAttribute(
      "href",
      "/site/cv.pdf",
    );
  });
});
