import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { requireEntry } from "@/content";
import { PostHeader } from "../PostHeader";

const PATH = "/projects/vrnft";

describe("PostHeader", () => {
  it("renders the registry title as the page's only h1", () => {
    render(<PostHeader path={PATH} />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(requireEntry(PATH).title);
  });

  it("includes the JSON-LD for the entry", () => {
    const { container } = render(<PostHeader path={PATH} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script?.textContent).toContain(requireEntry(PATH).title);
  });

  it("throws for an unregistered path", () => {
    expect(() => render(<PostHeader path="/projects/not-registered" />)).toThrow(/registry/);
  });
});
