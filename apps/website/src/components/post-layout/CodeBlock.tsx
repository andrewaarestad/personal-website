/**
 * CodeBlock - Preformatted code inside a TextSection
 *
 * @example
 * ```tsx
 * <TextSection>
 *   <p>The contract exposes one entry point:</p>
 *   <CodeBlock>{`function reveal() external onlyOwner`}</CodeBlock>
 * </TextSection>
 * ```
 */
export function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="my-6 overflow-x-auto rounded-md bg-surface border border-border-light p-4 text-body text-text-primary font-mono">
      {children}
    </pre>
  );
}
