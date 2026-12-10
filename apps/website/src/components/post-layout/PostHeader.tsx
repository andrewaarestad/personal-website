import { ContentMeta } from "@/components/content-meta";
import { ContentJsonLd } from "@/components/json-ld";
import { requireEntry } from "@/content";
import { H1Section } from "./H1Section";

/**
 * PostHeader - Title block for a registered post
 *
 * Reads the page's content registry entry, so the H1, the byline and the
 * JSON-LD all come from one place and can't drift from the page metadata.
 *
 * @example
 * ```tsx
 * <PostLayout>
 *   <PostHeader path="/projects/vrnft" />
 *   ...
 * </PostLayout>
 * ```
 */
export function PostHeader({ path }: { path: string }) {
  const entry = requireEntry(path);
  return (
    <header className="space-y-6">
      <H1Section text={entry.title} />
      <ContentMeta entry={entry} />
      {/* Last, so the hidden script doesn't take part in the spacing above. */}
      <ContentJsonLd path={path} />
    </header>
  );
}
