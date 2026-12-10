import type { ReactNode } from "react";

/**
 * Layout options for TextImageSection
 */
export type TextImageSectionLayout = "image-left" | "image-right";

/**
 * Props for H1Section component
 */
export interface H1SectionProps {
  text: string;
}

/**
 * Props for H2Section component
 */
export interface H2SectionProps {
  text: string;
}

/**
 * Props for TextSection component
 * Supports either text prop (for plain text) or children (for rich HTML content)
 */
export interface TextSectionProps {
  text?: string;
  children?: ReactNode;
}

/**
 * Props for ImageSection component
 */
export interface ImageSectionProps {
  imageUrl: string;
  /** Describe what the image shows; required for accessibility. */
  alt: string;
}

/**
 * Props for TextImageSection component
 * Supports either text prop (for plain text) or children (for rich HTML content)
 */
export interface TextImageSectionProps {
  text?: string;
  children?: ReactNode;
  imageUrl: string;
  /** Describe what the image shows; required for accessibility. */
  imageAlt: string;
  layout: TextImageSectionLayout;
}

/**
 * Props for DataVisualizationSection component
 */
export interface DataVisualizationSectionProps {
  title?: string;
  description?: string;
  children: ReactNode;
}
