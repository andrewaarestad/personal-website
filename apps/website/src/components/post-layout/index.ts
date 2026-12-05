/**
 * Post Layout System
 *
 * A flexible component system for creating beautiful, consistent project pages.
 * A post is a PostLayout whose children are a PostHeader followed by sections.
 */

export { PostLayout } from "./PostLayout";
export { PostHeader } from "./PostHeader";
export { H1Section } from "./H1Section";
export { H2Section } from "./H2Section";
export { TextSection } from "./TextSection";
export { ImageSection } from "./ImageSection";
export { TextImageSection } from "./TextImageSection";
export { DataVisualizationSection } from "./DataVisualizationSection";
export { CodeBlock } from "./CodeBlock";

export type {
  H1SectionProps,
  H2SectionProps,
  TextSectionProps,
  ImageSectionProps,
  TextImageSectionProps,
  TextImageSectionLayout,
  DataVisualizationSectionProps,
} from "./types";
export type { PostLayoutProps } from "./PostLayout";
