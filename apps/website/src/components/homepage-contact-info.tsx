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

function ContactCard({ link }: { link: SocialLink }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Reveal once, then stop observing.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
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
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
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
