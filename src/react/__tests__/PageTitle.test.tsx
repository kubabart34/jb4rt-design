import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageTitle } from "..";

describe("PageTitle", () => {
  it("wraps exactly the accent word", () => {
    const { container } = render(<PageTitle accent="naprawdę">Rzeczy, które naprawdę polecam.</PageTitle>);
    const accents = container.querySelectorAll(".jb-page-title__accent");
    expect(accents).toHaveLength(1);
    expect(accents[0]).toHaveTextContent(/^naprawdę$/);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Rzeczy, które naprawdę polecam.");
  });

  it("renders as h2 when asked", () => {
    render(<PageTitle as="h2">Pobierz wideo</PageTitle>);
    expect(screen.getByRole("heading", { level: 2 })).toHaveClass("jb-page-title");
  });
});
