import Image from "next/image";
import { RichText } from "./RichText";
import type { TextImageSectionProps } from "./types";

/**
 * TextImageSection - Combined text and image section with flexible layout
 *
 * Renders text alongside an image in a responsive grid layout.
 * Supports two layout modes: image-left and image-right.
 * Takes plain text (via `text`) or rich content (via children), with the same
 * typography as TextSection.
 *
 * On mobile, the image always appears above the text regardless of layout.
 *
 * @example
 * ```tsx
 * // Plain text - wrap freely, double newline = new paragraph
 * <TextImageSection
 *   text={`Our platform uses advanced machine learning
 *     algorithms to process sensor data in real-time.
 *
 *     The architecture handles thousands of events
 *     per second with sub-millisecond latency.`}
 *   imageUrl="/images/ml-architecture.jpg"
 *   imageAlt="Machine learning architecture diagram"
 *   layout="image-left"
 * />
 *
 * // Rich HTML content
 * <TextImageSection
 *   imageUrl="/images/ml-architecture.jpg"
 *   imageAlt="Machine learning architecture diagram"
 *   layout="image-left"
 * >
 *   <p><strong>Machine Learning:</strong> Advanced algorithms...</p>
 * </TextImageSection>
 * ```
 */
export function TextImageSection({
  text,
  children,
  imageUrl,
  imageAlt,
  layout,
}: TextImageSectionProps) {
  const isImageLeft = layout === "image-left";

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-start ${
        isImageLeft ? "" : "md:grid-flow-dense"
      }`}
    >
      {/* Text Content */}
      <div className={isImageLeft ? "md:order-2" : "md:order-1"}>
        <RichText text={text}>{children}</RichText>
      </div>

      {/* Image */}
      <div
        className={`aspect-square w-full rounded-lg overflow-hidden bg-white p-6 border border-border-light ${
          isImageLeft ? "md:order-1" : "md:order-2"
        }`}
      >
        <div className="relative w-full h-full">
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}
