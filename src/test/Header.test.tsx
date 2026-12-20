import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import Header from "../components/Header";

function renderHeader(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>
  );
}

describe("Header navigation", () => {
  it("renders the professional brand", () => {
    renderHeader();

    expect(
      screen.getByRole("link", {
        name: "Kaleb.Koelle",
      })
    ).toHaveAttribute("href", "/");
  });

  it("renders all seven navigation links", () => {
    renderHeader();

    const navigation = screen.getByRole("navigation", {
      name: "Primary navigation",
    });

    expect(
      within(navigation).getAllByRole("link")
    ).toHaveLength(7);
  });

  const navigationLinks = [
    ["Home", "/"],
    ["About", "/about"],
    ["Skills", "/skills"],
    ["Projects", "/projects"],
    ["Capstone", "/capstone"],
    ["Journal", "/journal"],
    ["Contact", "/contact"],
  ];

  it.each(navigationLinks)(
    "renders the %s navigation link",
    (label, path) => {
      renderHeader();

      expect(
        screen.getByRole("link", {
          name: label,
        })
      ).toHaveAttribute("href", path);
    }
  );

  it("identifies the active navigation link", () => {
    renderHeader("/projects");

    expect(
      screen.getByRole("link", {
        name: "Projects",
      })
    ).toHaveAttribute("aria-current", "page");
  });

  it("initially keeps the mobile menu closed", () => {
    renderHeader();

    expect(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("opens the mobile menu", async () => {
    const user = userEvent.setup();

    renderHeader();

    await user.click(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    );

    expect(
      screen.getByRole("button", {
        name: "Close navigation menu",
      })
    ).toHaveAttribute("aria-expanded", "true");

    expect(
      screen.getByRole("navigation")
    ).toHaveClass("is-open");
  });

  it("closes the mobile menu using the toggle", async () => {
    const user = userEvent.setup();

    renderHeader();

    await user.click(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    );

    await user.click(
      screen.getByRole("button", {
        name: "Close navigation menu",
      })
    );

    expect(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    ).toHaveAttribute("aria-expanded", "false");

    expect(
      screen.getByRole("navigation")
    ).not.toHaveClass("is-open");
  });

  it("closes the menu after selecting a page", async () => {
    const user = userEvent.setup();

    renderHeader();

    await user.click(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    );

    await user.click(
      screen.getByRole("link", {
        name: "About",
      })
    );

    expect(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the menu with Escape and restores focus", async () => {
    const user = userEvent.setup();

    renderHeader();

    await user.click(
      screen.getByRole("button", {
        name: "Open navigation menu",
      })
    );

    screen.getByRole("link", {
      name: "About",
    }).focus();

    await user.keyboard("{Escape}");

    const toggle = screen.getByRole("button", {
      name: "Open navigation menu",
    });

    expect(toggle).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    expect(toggle).toHaveFocus();
  });
});