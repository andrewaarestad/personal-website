import type { ReactElement, ReactNode } from "react";

/**
 * Type for post section components
 * These can be any React element that includes a key prop
 */
export type PostSection = ReactElement;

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
  alt?: string;
}

/**
 * Props for TextImageSection component
 * Supports either text prop (for plain text) or children (for rich HTML content)
 */
export interface TextImageSectionProps {
  text?: string;
  children?: ReactNode;
  imageUrl: string;
  imageAlt?: string;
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
