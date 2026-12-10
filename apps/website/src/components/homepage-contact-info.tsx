"use client";

import { useEffect, useRef, useState } from "react";
import { SocialIcon } from "@/components/icons";
import { SOCIAL_LINKS, opensInNewTab, type SocialLink, type SocialNetwork } from "@/lib/site";

/** Brand color each card's icon takes on hover. */
const HOVER_COLOR: Record<SocialNetwork, string> = {
  github: "group-hover:text-brand",
  linkedin: "group-hover:text-brand-secondary",
  medium: "group-hover:text-highlight",
  email: "group-hover:text-brand",
};

/**
 * "static": as rendered on the server, visible (also the no-JS state).
 * "hidden": waiting below the fold for its reveal. "revealed": animated in.
 */
type RevealState = "static" | "hidden" | "revealed";

function ContactCard({ link }: { link: SocialLink }) {
  const [reveal, setReveal] = useState<RevealState>("static");
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    // A card already on screen stays put; only cards below the fold animate in.
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    setReveal("hidden");
    // Reveal once, then stop observing.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReveal("revealed");
          observer.disconnect();
        }
      },
      {
        threshold: 0.3, // Trigger when 30% of the card is visible
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before fully in view
      }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={cardRef}
      href={link.url}
      {...(opensInNewTab(link.url) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group flex items-center gap-4 p-6 bg-canvas rounded-xl border-2 border-border-default hover:border-current transition-all duration-700 ${
        reveal === "hidden" ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
      }`}
    >
      <div className={`text-black ${HOVER_COLOR[link.network]} transition-colors`}>
        <SocialIcon network={link.network} className="w-6 h-6" />
      </div>
      <div>
        <div className="font-semibold text-body text-black group-hover:text-current transition-colors">
          {link.label}
        </div>
        <div className="text-body-sm text-text-tertiary">{link.handle}</div>
      </div>
      <svg
        className="ml-auto w-5 h-5 text-text-tertiary group-hover:text-current transition-colors"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  );
}

export function HomepageContactInfo() {
  return (
    <section className="border-t border-border-light bg-surface">
      <div className="container mx-auto px-6 py-16 max-w-3xl">
        <div className="max-w-2xl">
          <h2 className="text-h3 font-bold text-black mb-3">Get in Touch</h2>
          <p className="text-body-lg text-text-secondary mb-8">
            Connect with me on social media or send an email.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SOCIAL_LINKS.map((link) => (
              <ContactCard key={link.network} link={link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
