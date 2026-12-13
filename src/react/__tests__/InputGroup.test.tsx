import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Button, InputGroup } from "..";

describe("InputGroup", () => {
  it("shows the keyboard shortcut", () => {
    const { container } = render(<InputGroup aria-label="Szukaj" shortcut="/" />);
    expect(container.querySelector("kbd.jb-input-group__kbd")).toHaveTextContent("/");
  });

  it("forwards ref and props to the input", () => {
    const ref = createRef<HTMLInputElement>();
    render(<InputGroup ref={ref} aria-label="Link" placeholder="Wklej link do filmu..." />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(screen.getByRole("textbox", { name: "Link" })).toHaveAttribute("placeholder", "Wklej link do filmu...");
  });

  it("renders the action slot", () => {
    render(<InputGroup aria-label="Link" action={<Button>Pobierz</Button>} />);
    expect(screen.getByRole("button", { name: "Pobierz" }).parentElement).toHaveClass("jb-input-group__action");
  });
});
