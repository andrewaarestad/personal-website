import Image from "next/image";
import { SocialIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_NAME, SITE_REPO_URL, SOCIAL_LINKS, opensInNewTab } from "@/lib/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border-light bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-10 max-w-5xl">
        {/* Top section: Photo + name + social links */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
          <Image
            src="/img/andrew_head.jpg"
            alt={SITE_NAME}
            width={80}
            height={80}
            className="rounded-full object-cover w-20 h-20"
          />
          <div className="text-center sm:text-left">
            <p className="text-body-lg font-semibold text-foreground mb-3">{SITE_NAME}</p>
            <ul className="flex items-center gap-4">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.network}>
                  <a
                    href={link.url}
                    {...(opensInNewTab(link.url)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-text-tertiary hover:text-foreground transition-colors"
                    aria-label={link.label}
                  >
                    <SocialIcon network={link.network} className="w-5 h-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom section: Copyright + theme toggle */}
        <div className="border-t border-border-light pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-body-sm text-text-secondary text-center sm:text-left">
            <p>
              © {currentYear} {SITE_NAME}
            </p>
            <p className="text-text-tertiary text-xs mt-1">
              Code:{" "}
              <a
                href={`${SITE_REPO_URL}/blob/main/LICENSE`}
                className="underline hover:text-text-secondary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                MIT License
              </a>
              {" · "}Content & design reserved
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-body-sm text-text-tertiary hidden sm:inline">Theme:</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
