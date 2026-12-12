import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Tagline: Orwell Riff | Design Preview",
  description: "Mock of the homepage hero with a tagline adapted from Orwell",
  robots: { index: false, follow: false },
};

const ESSAY_URL =
  "https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/in-front-of-your-nose/";

type CreditStyle = "footnote" | "apologies";

const TAGLINE_SEE_IT =
  "Mostly I try to see what's in front of my nose. Turns out that's a constant struggle.";
const TAGLINE_STRUGGLING = "Constantly struggling to see what's in front of my nose.";

function OrwellHero({
  credit,
  tagline = TAGLINE_SEE_IT,
}: {
  credit: CreditStyle;
  tagline?: string;
}) {
  return (
    <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-gradient-brand-subtle via-background to-gradient-brand-secondary-subtle">
      <div className="container mx-auto px-6 py-16 max-w-2xl">
        <div className="space-y-8">
          <div className="w-12 h-1 bg-brand" aria-hidden="true" />
          <div>
            <h1 className="text-h1 font-extrabold text-foreground mb-4">Hi, I&apos;m Andrew.</h1>
            <p className="text-body-lg text-text-secondary">
              {tagline}
              {credit === "footnote" && (
                <sup className="ml-0.5">
                  <a
                    href={ESSAY_URL}
                    className="text-brand hover:text-brand-dark no-underline"
                    aria-label="Source: George Orwell, In Front of Your Nose"
                  >
                    *
                  </a>
                </sup>
              )}
            </p>
            {credit === "footnote" && (
              <p className="text-label-sm text-text-tertiary mt-3">
                * George Orwell,{" "}
                <a href={ESSAY_URL} className="underline underline-offset-2 hover:text-brand">
                  &ldquo;In Front of Your Nose,&rdquo;
                </a>{" "}
                1946
              </p>
            )}
            {credit === "apologies" && (
              <p className="text-label-sm text-text-tertiary mt-3 italic">
                with apologies to{" "}
                <a href={ESSAY_URL} className="underline underline-offset-2 hover:text-brand">
                  Orwell
                </a>
              </p>
            )}
          </div>
          <Button variant="brand" asChild>
            <Link href="/projects">See my work →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function TaglineOrwellPreview() {
  return (
    <main className="min-h-screen bg-canvas">
      <header className="border-b border-border-default bg-surface">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-h3 font-bold text-black">Tagline Preview: Orwell Riff</h1>
          <p className="text-body text-text-secondary mt-2">
            The homepage hero with a tagline adapted from Orwell&apos;s 1946 essay, with two ways to
            credit him.
          </p>
        </div>
      </header>

      <section className="border-b-8 border-border-light">
        <div className="container mx-auto px-6 py-6 bg-surface">
          <h2 className="text-h6 font-semibold text-black">A: Footnote</h2>
          <p className="text-body-sm text-text-secondary max-w-2xl">
            An asterisk and a small source line under the tagline, linking to the essay.
          </p>
        </div>
        <OrwellHero credit="footnote" />
      </section>

      <section className="border-b-8 border-border-light">
        <div className="container mx-auto px-6 py-6 bg-surface">
          <h2 className="text-h6 font-semibold text-black">B: &ldquo;With apologies&rdquo;</h2>
          <p className="text-body-sm text-text-secondary max-w-2xl">
            A wink instead of a citation. Makes the paraphrase feel deliberate.
          </p>
        </div>
        <OrwellHero credit="apologies" />
      </section>

      <section>
        <div className="container mx-auto px-6 py-6 bg-surface">
          <h2 className="text-h6 font-semibold text-black">
            C: &ldquo;Constantly struggling&rdquo; + &ldquo;With apologies&rdquo;
          </h2>
          <p className="text-body-sm text-text-secondary max-w-2xl">
            A single, shorter line that leads with the struggle, with the same wink to Orwell.
          </p>
        </div>
        <OrwellHero credit="apologies" tagline={TAGLINE_STRUGGLING} />
      </section>
    </main>
  );
}
