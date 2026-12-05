import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";

const pathname = vi.hoisted(() => ({ value: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.value }));

import { Breadcrumb } from "../breadcrumb";

describe("Breadcrumb", () => {
  beforeEach(() => {
    pathname.value = "/";
  });

  it("renders nothing on the home page", () => {
    const { container } = render(<Breadcrumb />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders an ordered list with the current page marked", () => {
    pathname.value = "/projects/mevcube";
    render(<Breadcrumb />);

    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    const items = within(nav).getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(within(nav).getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/projects"
    );
    expect(within(nav).getByText("mevcube")).toHaveAttribute("aria-current", "page");
  });

  it("does not link to a section without its own page", () => {
    pathname.value = "/design-preview/mobile-hero";
    render(<Breadcrumb />);
    expect(screen.queryByRole("link", { name: /design preview/i })).not.toBeInTheDocument();
    expect(screen.getByText("Design Preview")).toBeInTheDocument();
  });
});
