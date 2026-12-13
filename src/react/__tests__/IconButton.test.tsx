import { render, screen } from "@testing-library/react";
import { Sun } from "lucide-react";
import { describe, expect, it } from "vitest";
import { IconButton } from "..";

describe("IconButton", () => {
  it("is named by its label", () => {
    render(<IconButton icon={Sun} label="Zmień motyw" />);
    expect(screen.getByRole("button", { name: "Zmień motyw" })).toHaveClass("jb-icon-button");
  });

  it("adds the glass modifier", () => {
    render(<IconButton icon={Sun} label="x" glass />);
    expect(screen.getByRole("button")).toHaveClass("jb-icon-button--glass");
  });

  it("requires a label at the type level", () => {
    // @ts-expect-error label is required for icon-only buttons
    render(<IconButton icon={Sun} />);
  });
});
