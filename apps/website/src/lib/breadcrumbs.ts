import { contentEntries, getEntryByPath, type ContentEntry } from "@/content";

export interface Crumb {
  label: string;
  /** Absent when the segment has no page of its own (e.g. /design-preview), or for the current page. */
  href?: string;
  current: boolean;
}

/**
 * Pages that aren't in the content registry. Only these, registered entries and
 * the home page get links; any other intermediate segment is shown as plain text,
 * so the trail never links to a 404.
 */
const UNREGISTERED_PAGES: Record<string, string> = {
  "/projects": "Projects",
  "/theme-test": "Theme Test",
};

/** Labels for path segments that have no page of their own. */
const SECTION_LABELS: Record<string, string> = {
  "/design-preview": "Design Preview",
};

function titleCase(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** The breadcrumb trail for a pathname; empty on the home page. */
export function buildBreadcrumbs(
  pathname: string,
  entries: readonly ContentEntry[] = contentEntries
): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return [];

  const crumbs: Crumb[] = [{ label: "Home", href: "/", current: false }];
  segments.forEach((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join("/")}`;
    const current = index === segments.length - 1;
    const entry = getEntryByPath(path, entries);
    const pageLabel = entry?.title ?? UNREGISTERED_PAGES[path];
    const label = pageLabel ?? SECTION_LABELS[path] ?? titleCase(segment);
    const linkable = !current && pageLabel !== undefined;
    crumbs.push({ label, current, ...(linkable ? { href: path } : {}) });
  });
  return crumbs;
}
