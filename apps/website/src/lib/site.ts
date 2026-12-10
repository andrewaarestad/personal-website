/**
 * Site-wide publishing constants.
 *
 * The apex domain (andrewaarestad.com) 307-redirects to www in production,
 * so the www hostname is the canonical origin for every absolute URL we emit
 * (canonical links, Open Graph, JSON-LD, sitemap, RSS).
 */
export const SITE_URL = "https://www.andrewaarestad.com";

export const SITE_NAME = "Andrew Aarestad";

export const SITE_DESCRIPTION =
  "A modern personal website built with Next.js and AI-assisted development";

export const DEFAULT_AUTHOR = { name: "Andrew Aarestad", url: SITE_URL } as const;

/** Existing social preview image, used when an entry has no image of its own. */
export const DEFAULT_OG_IMAGE = "/img/andrew_head.jpg";

export const FEED_PATH = "/feed.xml";

export const FEED_TITLE = `${SITE_NAME} — Projects & Writing`;

/** Converts a site-relative path (e.g. "/projects/foo") into an absolute canonical URL. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Source repository for this site. */
export const SITE_REPO_URL = "https://github.com/andrewaarestad/personal-website";

export const GITHUB_PROFILE_URL = "https://github.com/andrewaarestad";

export const CONTACT_EMAIL = "andrew@hypercolordigital.com";

export type SocialNetwork = "github" | "linkedin" | "medium" | "email";

export interface SocialLink {
  network: SocialNetwork;
  /** Display name, also used as the accessible label for icon-only links. */
  label: string;
  url: string;
  /** Human-readable handle shown next to the label. */
  handle: string;
}

/** Every place that lists contact or social links reads from here. */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { network: "github", label: "GitHub", url: GITHUB_PROFILE_URL, handle: "@andrewaarestad" },
  {
    network: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/andrew-aarestad/",
    handle: "@andrew-aarestad",
  },
  {
    network: "medium",
    label: "Medium",
    url: "https://medium.com/@andrew.aarestad",
    handle: "@andrew.aarestad",
  },
  { network: "email", label: "Email", url: `mailto:${CONTACT_EMAIL}`, handle: CONTACT_EMAIL },
];

/** True for links that leave the site in a new tab (everything but mailto: and site paths). */
export function opensInNewTab(url: string): boolean {
  return /^https?:\/\//.test(url);
}
