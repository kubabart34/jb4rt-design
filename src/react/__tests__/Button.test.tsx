import { render, screen } from "@testing-library/react";
import { Download } from "lucide-react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Button } from "..";

describe("Button", () => {
  it("defaults to the secondary, medium variant", () => {
    render(<Button>Pobierz</Button>);
    expect(screen.getByRole("button", { name: "Pobierz" })).toHaveClass("jb-button", "jb-button--secondary");
    expect(screen.getByRole("button")).not.toHaveClass("jb-button--sm");
  });

  it("applies variant, size and extra className", () => {
    render(<Button variant="primary" size="sm" className="extra">Go</Button>);
    expect(screen.getByRole("button")).toHaveClass("jb-button--primary", "jb-button--sm", "extra");
  });

  it("defaults type to button so it never submits forms by accident", () => {
    render(<Button>Go</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("renders an icon hidden from assistive tech", () => {
    const { container } = render(<Button icon={Download}>Pobierz</Button>);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("passes classes to its only child with asChild", () => {
    render(<Button asChild variant="primary"><a href="/x">Link</a></Button>);
    const link = screen.getByRole("link", { name: "Link" });
    expect(link).toHaveAttribute("href", "/x");
    expect(link).toHaveClass("jb-button", "jb-button--primary");
  });

  it("forwards ref to the button", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Go</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
