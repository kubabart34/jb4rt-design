import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Chip, ChipGroup } from "..";

describe("Chip", () => {
  it("exposes selection through aria-pressed", () => {
    render(<><Chip selected>Najlepsza</Chip><Chip>4K</Chip></>);
    expect(screen.getByRole("button", { name: "Najlepsza" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "4K" })).toHaveAttribute("aria-pressed", "false");
  });

  it("renders the count", () => {
    const { container } = render(<Chip count={48}>Wszystko</Chip>);
    expect(container.querySelector(".jb-chip__count")).toHaveTextContent("48");
  });

  it("activates with Enter and Space", async () => {
    const onClick = vi.fn();
    render(<Chip onClick={onClick}>Tech</Chip>);
    screen.getByRole("button").focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});

describe("ChipGroup", () => {
  it("is a labelled group", () => {
    render(<ChipGroup label="Jakość"><Chip>4K</Chip></ChipGroup>);
    expect(screen.getByRole("group", { name: "Jakość" })).toHaveClass("jb-chip-group");
  });
});

describe("Chip text", () => {
  it("lets long labels wrap instead of truncating", () => {
    const { container } = render(<Chip>Bardzo długa nazwa kategorii</Chip>);
    expect(container.querySelector(".jb-truncate")).toBeNull();
  });
});
