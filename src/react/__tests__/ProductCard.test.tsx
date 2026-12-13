import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductCard } from "..";

describe("ProductCard", () => {
  it("pads the index to three digits", () => {
    const { container } = render(<ProductCard index={1} title="MacBook Air M5" meta={["Apple", "Tech"]} href="/p/1" />);
    expect(container.querySelector(".jb-product-card__index")).toHaveTextContent("001");
  });

  it("joins meta with a middle dot", () => {
    const { container } = render(<ProductCard index={2} title="X" meta={["Apple", "Tech"]} href="/p/2" />);
    expect(container.querySelector(".jb-product-card__meta")).toHaveTextContent("Apple · Tech");
  });

  it("links the title to href, as the only link", () => {
    render(<ProductCard index={3} title="Xbox Series S" meta={[]} href="/p/3" />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/p/3");
    expect(links[0]).toHaveAccessibleName("Xbox Series S");
  });

  it("renders the link with a custom component", () => {
    const Custom = (props: { href: string; children?: React.ReactNode }) => <a data-custom {...props} />;
    render(<ProductCard index={4} title="MX Master 3S" meta={[]} href="/p/4" linkAs={Custom} />);
    expect(screen.getByRole("link")).toHaveAttribute("data-custom");
  });
});

describe("ProductCard text", () => {
  it("does not single-line truncate the title or meta", () => {
    const { container } = render(<ProductCard index={5} title="Raspberry Pi 5 Starter Kit 8GB" meta={["Raspberry", "Tech"]} href="/p/5" />);
    expect(container.querySelector(".jb-product-card__title")).not.toHaveClass("jb-truncate");
    expect(container.querySelector(".jb-product-card__meta")).not.toHaveClass("jb-truncate");
  });
});
