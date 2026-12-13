import { render, screen } from "@testing-library/react";
import { Menu } from "lucide-react";
import { describe, expect, it } from "vitest";
import { Fab } from "..";

describe("Fab", () => {
  it("shows a positive badge and includes it in the name", () => {
    const { container } = render(<Fab icon={Menu} label="Kolejka" badge={1} />);
    expect(container.querySelector(".jb-fab__badge")).toHaveTextContent("1");
    expect(screen.getByRole("button")).toHaveAccessibleName("Kolejka (1)");
  });

  it("hides a zero badge", () => {
    const { container } = render(<Fab icon={Menu} label="Kolejka" badge={0} />);
    expect(container.querySelector(".jb-fab__badge")).toBeNull();
    expect(screen.getByRole("button")).toHaveAccessibleName("Kolejka");
  });
});
