import type { ReactNode } from "react";
import { normalizeText } from "./normalizeText";

/**
 * Typography for the prose inside post sections. TextSection and
 * TextImageSection share it, so a paragraph looks the same whether it comes
 * from the `text` prop or from children, and pages never style `<p>` themselves.
 */
const RICH_TEXT_CLASS =
  "prose prose-lg dark:prose-invert max-w-none prose-p:text-body-lg prose-p:leading-relaxed prose-p:text-text-secondary";

/**
 * Renders either normalized plain text (double newline = new paragraph) or
 * rich children, inside the shared prose styles.
 */
export function RichText({ text, children }: { text?: string; children?: ReactNode }) {
  return (
    <div className={RICH_TEXT_CLASS}>
      {text
        ? normalizeText(text).map((paragraph, index) => <p key={index}>{paragraph}</p>)
        : children}
    </div>
  );
}
