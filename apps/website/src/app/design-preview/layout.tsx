import type { Metadata } from "next";

/** Design previews are working material for review, not pages for search results. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DesignPreviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
