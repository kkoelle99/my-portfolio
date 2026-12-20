import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import App from "../App";

function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("Application routing", () => {
  const routes = [
    "/",
    "/about",
    "/skills",
    "/projects",
    "/capstone",
    "/journal",
    "/contact",
  ];

  it.each(routes)(
    "renders the application layout at %s",
    (path) => {
      renderApp(path);

      expect(
        screen.getByRole("banner")
      ).toBeInTheDocument();

      expect(
        screen.getByRole("main")
      ).toBeInTheDocument();

      expect(
        screen.getByRole("contentinfo")
      ).toBeInTheDocument();

      expect(
        within(screen.getByRole("main")).getByRole(
          "heading",
          { level: 1 }
        )
      ).toBeInTheDocument();
    }
  );

  it("renders the home page", () => {
    renderApp();

    expect(
      screen.getByRole("heading", {
        name: /hi, i'm kaleb koelle/i,
      })
    ).toBeInTheDocument();
  });

  it("navigates to the projects page", async () => {
    const user = userEvent.setup();

    renderApp();

    const navigation = screen.getByRole("navigation", {
      name: "Primary navigation",
    });

    await user.click(
      within(navigation).getByRole("link", {
        name: "Projects",
      })
    );

    expect(
      screen.getByRole("heading", {
        name: "Software Development Projects",
        level: 1,
      })
    ).toBeInTheDocument();
  });

  it("navigates to the capstone page", async () => {
    const user = userEvent.setup();

    renderApp();

    await user.click(
      screen.getByRole("link", {
        name: "Explore My Capstone",
      })
    );

    expect(
      screen.getByRole("heading", {
        name: "Rocket League Analytics Dashboard",
        level: 1,
      })
    ).toBeInTheDocument();
  });

  it("supports keyboard focus through the skip link", async () => {
    const user = userEvent.setup();

    renderApp();

    await user.click(
      screen.getByRole("link", {
        name: "Skip to main content",
      })
    );

    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("renders a fallback page for unknown routes", () => {
    renderApp("/invalid-portfolio-page");

    expect(
      within(screen.getByRole("main")).getByRole(
        "heading",
        { level: 1 }
      )
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", {
        name: /hi, i'm kaleb koelle/i,
      })
    ).not.toBeInTheDocument();
  });
});