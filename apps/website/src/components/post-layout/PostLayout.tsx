import type { ReactNode } from "react";
import { PageContainer } from "@/components/ui/page-container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export interface PostLayoutProps {
  /** The post's sections, in order. */
  children: ReactNode;
  /** Optional className for the main container */
  className?: string;
}

/**
 * PostLayout - A consistent layout component for project/post pages
 *
 * Stacks its children vertically with consistent spacing and styling.
 *
 * @example
 * ```tsx
 * <PostLayout>
 *   <PostHeader path="/projects/my-project" />
 *   <TextSection text="This is an introduction..." />
 *   <ImageSection imageUrl="/path/to/image.jpg" alt="What the image shows" />
 * </PostLayout>
 * ```
 */
export function PostLayout({ children, className }: PostLayoutProps) {
  return (
    <main className={cn("min-h-screen bg-canvas", className)}>
      <Section spacing="none">
        <PageContainer size="medium">
          <article className="py-20 space-y-12">{children}</article>
        </PageContainer>
      </Section>
    </main>
  );
}
