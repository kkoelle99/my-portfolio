import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import App from "../App";
import { projects } from "../data/projects";
import { capstone } from "../data/capstone";
import { getJournalEntries } from "../data/journal";

function renderPortfolio(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("Portfolio content", () => {
  it("displays every configured project", () => {
    renderPortfolio("/projects");

    for (const project of projects) {
      expect(
        screen.getByRole("heading", {
          name: project.title,
        })
      ).toBeInTheDocument();
    }
  });

  it("provides a link to the featured capstone", () => {
    renderPortfolio("/projects");

    expect(
      screen.getByRole("link", {
        name: "View Project",
      })
    ).toHaveAttribute("href", "/capstone");
  });

  it("displays the capstone version", () => {
    renderPortfolio("/capstone");

    expect(
      screen.getAllByText(capstone.version).length
    ).toBeGreaterThan(0);
  });

  it("displays the total number of passing tests", () => {
    renderPortfolio("/capstone");

    const totalTests =
      capstone.progress.backendTests +
      capstone.progress.frontendTests;

    expect(
      screen.getByText(
        totalTests.toLocaleString("en-US"),
        { exact: true }
      )
    ).toBeInTheDocument();
  });

  it("displays development task progress", () => {
    renderPortfolio("/capstone");

    const progress = screen.getByRole("progressbar", {
      name: "Development task completion",
    });

    expect(progress).toHaveAttribute(
      "value",
      String(capstone.progress.completedTasks)
    );

    expect(progress).toHaveAttribute(
      "max",
      String(capstone.progress.totalTasks)
    );
  });

  it("displays development sprint progress", () => {
    renderPortfolio("/capstone");

    const progress = screen.getByRole("progressbar", {
      name: "Development sprint completion",
    });

    expect(progress).toHaveAttribute(
      "value",
      String(capstone.progress.completedSprints)
    );

    expect(progress).toHaveAttribute(
      "max",
      String(capstone.progress.totalSprints)
    );
  });

  it("displays all development milestones", () => {
  renderPortfolio("/capstone");

  const milestoneSection = screen.getByRole("region", {
    name: "Milestones",
  });

  const milestoneCards = within(milestoneSection)
    .getAllByRole("article");

  expect(milestoneCards).toHaveLength(
    capstone.milestones.length
  );

  for (const milestone of capstone.milestones) {
    expect(
      within(milestoneSection).getByRole("heading", {
        name: milestone.title,
        level: 3,
      })
    ).toBeInTheDocument();

    expect(
      within(milestoneSection).getByText(
        milestone.version
      )
    ).toBeInTheDocument();
  }
});

  it("displays four capstone screenshots", () => {
    renderPortfolio("/capstone");

    const images = within(
      screen.getByRole("main")
    ).getAllByRole("img");

    expect(images).toHaveLength(4);

    for (const image of images) {
      expect(image.getAttribute("alt")?.trim())
        .toBeTruthy();
    }
  });

  it("lists all published journal entries", () => {
    renderPortfolio("/journal");

    for (const entry of getJournalEntries()) {
      expect(
        screen.getByRole("link", {
          name: entry.title,
        })
      ).toBeInTheDocument();
    }
  });

  it("opens a journal entry from the archive", async () => {
    const user = userEvent.setup();

    renderPortfolio("/journal");

    const entry = getJournalEntries()[0];

    await user.click(
      screen.getByRole("link", {
        name: entry.title,
      })
    );

    expect(
      screen.getByRole("heading", {
        name: entry.title,
        level: 1,
      })
    ).toBeInTheDocument();
  });

  it("renders all journal article sections", () => {
    const entry = getJournalEntries()[0];

    renderPortfolio(`/journal/${entry.slug}`);

    for (const section of entry.sections) {
      expect(
        screen.getByRole("heading", {
          name: section.heading,
        })
      ).toBeInTheDocument();
    }
  });

  it("renders all three journal screenshots", () => {
    const entry = getJournalEntries()[0];

    renderPortfolio(`/journal/${entry.slug}`);

    expect(
      within(
        screen.getByRole("main")
      ).getAllByRole("img")
    ).toHaveLength(3);
  });

  it("handles an unknown journal entry", () => {
    renderPortfolio("/journal/unknown-entry");

    expect(
      within(screen.getByRole("main")).getByRole(
        "heading",
        { level: 1 }
      )
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", {
        name: getJournalEntries()[0].title,
        level: 1,
      })
    ).not.toBeInTheDocument();
  });

  it("includes a contact email link", () => {
    renderPortfolio("/contact");

    const links = within(
      screen.getByRole("main")
    ).getAllByRole("link");

    expect(
      links.some((link) =>
        link.getAttribute("href")?.startsWith("mailto:")
      )
    ).toBe(true);
  });

  it("includes a footer on the home page", () => {
    renderPortfolio("/");

    expect(
      screen.getByRole("contentinfo")
    ).toBeInTheDocument();
  });
});