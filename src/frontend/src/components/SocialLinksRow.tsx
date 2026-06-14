import { SOCIAL_PLATFORMS, type SocialLinksRecord } from "../lib/socialLinks";

interface SocialLinksRowProps {
  links?: SocialLinksRecord | null;
  className?: string;
}

/**
 * Renders a row of brand-icon shortcut links for the platforms where the
 * user has saved a profile URL. Each icon is a real anchor opening the URL
 * in a new tab.
 */
export default function SocialLinksRow({
  links,
  className,
}: SocialLinksRowProps) {
  if (!links) return null;

  const visible = SOCIAL_PLATFORMS.filter((p) => {
    const v = links[p.key];
    return typeof v === "string" && v.length > 0;
  });

  if (visible.length === 0) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${className ?? ""}`.trim()}
    >
      {visible.map((p) => {
        const href = links[p.key] as string;
        return (
          <a
            key={p.key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${p.label} profile`}
            title={p.label}
            className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/30 hover:text-foreground"
          >
            <p.Icon
              width={16}
              height={16}
              className="transition-transform group-hover:scale-110"
            />
          </a>
        );
      })}
    </div>
  );
}
