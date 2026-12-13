import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Nav } from "..";

describe("Nav", () => {
  it("renders brand, links and actions slots in a navigation landmark", () => {
    render(<Nav brand={<span>Toolbox</span>} links={<a href="/v">Wideo</a>} actions={<button>T</button>} aria-label="Główna" />);
    const nav = screen.getByRole("navigation", { name: "Główna" });
    expect(nav).toHaveClass("jb-nav");
    expect(nav.querySelector(".jb-nav__brand")).toHaveTextContent("Toolbox");
    expect(nav.querySelector(".jb-nav__links")).toContainElement(screen.getByRole("link"));
    expect(nav.querySelector(".jb-nav__actions")).toContainElement(screen.getByRole("button"));
  });
});
