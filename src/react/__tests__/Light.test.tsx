import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Beams, LightFooter, LightHero, Tags, TopBar } from "..";

describe("Beams", () => {
  it("draws on a hidden canvas and offers pause only where the light keeps moving", () => {
    const { container, rerender } = render(<Beams variant="hero" />);
    expect(container.querySelector("canvas.jb-beams")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button")).toHaveAccessibleName("Zatrzymaj animację tła");
    rerender(<Beams variant="footer" />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<Beams variant="card" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("TopBar", () => {
  it("puts links in a named navigation landmark between brand and actions", () => {
    render(<TopBar brand={<a href="/">Home</a>} links={<a href="/a" aria-current="page">O mnie</a>} linksLabel="Główna nawigacja" actions={<a className="jb-square" href="/en">EN</a>} />);
    expect(screen.getByRole("banner")).toHaveClass("jb-topbar");
    expect(screen.getByRole("navigation", { name: "Główna nawigacja" })).toContainElement(screen.getByRole("link", { name: "O mnie" }));
  });
});

describe("Tags", () => {
  it("renders one tone per group with a hidden label for each group", () => {
    render(<Tags groups={[{ tone: "status", label: "Status", values: ["Prototyp"] }, { tone: "tech", label: "Technologie", values: ["React", "Python"] }]} />);
    expect(screen.getByText("Prototyp")).toHaveClass("jb-tag", "jb-tag--status");
    expect(screen.getByText("Python")).toHaveClass("jb-tag--tech");
    expect(screen.getByText("Technologie")).toHaveClass("jb-visually-hidden");
  });
});

describe("LightHero and LightFooter", () => {
  it("renders the hero title, lead and content props", () => {
    render(<LightHero title={<h1 className="jb-light-hero__title">Cześć</h1>} lead="Opis" contentProps={{ "data-in": true }} />);
    expect(screen.getByRole("heading", { name: "Cześć" }).parentElement).toHaveAttribute("data-in");
    expect(screen.getByText("Opis")).toHaveClass("jb-light-hero__lead");
  });

  it("links the big word, opens external links in a new tab and announces it", () => {
    render(<LightFooter question="Pytanie?" word="Napisz." href="https://example.com" external wordHint="LinkedIn, nowa karta"><span>© 2026</span><a href="#main">Na górę</a></LightFooter>);
    const word = screen.getByRole("link", { name: /^Napisz\.\s?\(LinkedIn, nowa karta\)$/ });
    expect(word).toHaveAttribute("target", "_blank");
    expect(word).toHaveAttribute("data-glow");
    expect(screen.getByText("Na górę").parentElement).toHaveClass("jb-light-footer__end");
  });
});
