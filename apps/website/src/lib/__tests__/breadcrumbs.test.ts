import { describe, it, expect } from "vitest";
import { buildBreadcrumbs } from "../breadcrumbs";

describe("buildBreadcrumbs", () => {
  it("is empty on the home page", () => {
    expect(buildBreadcrumbs("/")).toEqual([]);
  });

  it("uses registry titles and marks only the last crumb as current", () => {
    expect(buildBreadcrumbs("/projects/fluid-water-meter")).toEqual([
      { label: "Home", href: "/", current: false },
      { label: "Projects", href: "/projects", current: false },
      { label: "FLUID Water Meter", current: true },
    ]);
  });

  it("keeps registry casing that title-casing would break", () => {
    expect(buildBreadcrumbs("/projects/vrnft").at(-1)?.label).toBe("vrnft");
  });

  it("does not link a segment that has no page", () => {
    const crumbs = buildBreadcrumbs("/design-preview/color-exploration");
    expect(crumbs[1]).toEqual({ label: "Design Preview", current: false });
    expect(crumbs[2]).toEqual({ label: "Color Exploration", current: true });
  });

  it("ignores trailing slashes", () => {
    expect(buildBreadcrumbs("/projects/")).toEqual([
      { label: "Home", href: "/", current: false },
      { label: "Projects", current: true },
    ]);
  });
});
