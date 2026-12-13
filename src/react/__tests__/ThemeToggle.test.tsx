import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ThemeToggle } from "..";

describe("ThemeToggle", () => {
  it("does not change the theme on first render", () => {
    render(<ThemeToggle />);
    expect(document.documentElement).not.toHaveAttribute("data-theme");
  });

  it("toggles data-theme and stores the choice", async () => {
    render(<ThemeToggle />);
    await userEvent.click(screen.getByRole("button"));
    const first = document.documentElement.getAttribute("data-theme");
    expect(["light", "dark"]).toContain(first);
    expect(localStorage.getItem("jb-theme")).toBe(first);
    await userEvent.click(screen.getByRole("button"));
    expect(document.documentElement.getAttribute("data-theme")).not.toBe(first);
  });

  it("has an accessible name", () => {
    render(<ThemeToggle />);
    expect(screen.getByRole("button")).toHaveAccessibleName(/motyw|theme/i);
  });

  it("uses a custom storage key", async () => {
    render(<ThemeToggle storageKey="my-theme" />);
    await userEvent.click(screen.getByRole("button"));
    expect(localStorage.getItem("my-theme")).not.toBeNull();
  });
});
