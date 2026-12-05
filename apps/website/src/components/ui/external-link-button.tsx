import { ExternalLinkIcon, GitHubIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const ICONS = { external: ExternalLinkIcon, github: GitHubIcon } as const;

export interface ExternalLinkButtonProps {
  text: string;
  url: string;
  /** Leading icon. Use "github" for repository and profile links. Defaults to "external". */
  icon?: keyof typeof ICONS;
  className?: string;
}

/** High-contrast pill link that opens an external page in a new tab. */
export function ExternalLinkButton({
  text,
  url,
  icon = "external",
  className,
}: ExternalLinkButtonProps) {
  const Icon = ICONS[icon];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-lg transition-colors",
        "bg-gray-900 text-gray-50 hover:bg-gray-800",
        "dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-gray-200",
        className
      )}
    >
      <Icon className="w-6 h-6 group-hover:text-brand transition-colors" />
      {text}
    </a>
  );
}
