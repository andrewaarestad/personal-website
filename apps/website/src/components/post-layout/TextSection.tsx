import { RichText } from "./RichText";
import type { TextSectionProps } from "./types";

/**
 * TextSection - Body text section for post pages
 *
 * Takes plain text (via `text`) or rich content (via children). Plain text is
 * normalized so authors can wrap lines freely in source code; a double newline
 * starts a new paragraph. Children get the same typography, so `<p>` elements
 * need no classes of their own.
 *
 * @example
 * ```tsx
 * <TextSection
 *   text={`This project explores the intersection
 *     of machine learning and IoT sensors.
 *
 *     We built a complete platform from scratch.`}
 * />
 *
 * <TextSection>
 *   <p><strong>Hardware:</strong> Custom sensors and firmware</p>
 * </TextSection>
 * ```
 */
export function TextSection({ text, children }: TextSectionProps) {
  return <RichText text={text}>{children}</RichText>;
}
