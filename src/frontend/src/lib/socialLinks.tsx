import type { ComponentType, SVGProps } from "react";

export type SocialPlatform =
  | "youtube"
  | "facebook"
  | "x"
  | "linkedin"
  | "telegram";

// Inline brand glyphs — sized via width/height props, fill currentColor.
// Each viewBox is 24x24.

const YoutubeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.546 15.568V8.432L15.818 12l-6.272 3.568z" />
  </svg>
);

const FacebookIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.017 1.792-4.687 4.533-4.687 1.312 0 2.686.235 2.686.235v2.967h-1.514c-1.491 0-1.955.93-1.955 1.886v2.266h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
  </svg>
);

const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TelegramIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export interface PlatformConfig {
  key: SocialPlatform;
  label: string;
  placeholder: string;
  hint: string;
  // Returns null if valid, or an error message if invalid.
  validate: (url: string) => string | null;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

// Validators — each accepts the exact official profile URL formats.
// Empty input is treated as "not set" and returns null (no error).

function validateYoutube(url: string): string | null {
  if (!url) return null;
  // Accepts: youtube.com/@handle, /channel/UC..., /c/name, /user/name
  const pattern =
    /^https:\/\/(www\.)?youtube\.com\/(@[A-Za-z0-9._-]{3,30}|channel\/UC[A-Za-z0-9_-]{22}|c\/[A-Za-z0-9._-]+|user\/[A-Za-z0-9._-]+)\/?$/;
  return pattern.test(url)
    ? null
    : "Must be a YouTube profile URL like https://youtube.com/@yourname";
}

function validateFacebook(url: string): string | null {
  if (!url) return null;
  // Accepts: facebook.com/<handle> or facebook.com/profile.php?id=<digits>
  const pattern =
    /^https:\/\/(www\.)?facebook\.com\/([A-Za-z0-9.]{3,50}|profile\.php\?id=\d+)\/?$/;
  return pattern.test(url)
    ? null
    : "Must be a Facebook profile URL like https://facebook.com/yourname";
}

function validateX(url: string): string | null {
  if (!url) return null;
  // Accepts: x.com/<handle> or twitter.com/<handle>
  const pattern =
    /^https:\/\/(www\.)?(x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/?$/;
  return pattern.test(url)
    ? null
    : "Must be an X (Twitter) profile URL like https://x.com/yourname";
}

function validateLinkedin(url: string): string | null {
  if (!url) return null;
  // Accepts: linkedin.com/in/<handle>
  const pattern =
    /^https:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9-]{3,100}\/?$/;
  return pattern.test(url)
    ? null
    : "Must be a LinkedIn profile URL like https://linkedin.com/in/yourname";
}

function validateTelegram(url: string): string | null {
  if (!url) return null;
  // Accepts: t.me/<handle> (5-32 chars, must start with letter)
  const pattern = /^https:\/\/(www\.)?t\.me\/[A-Za-z][A-Za-z0-9_]{4,31}\/?$/;
  return pattern.test(url)
    ? null
    : "Must be a Telegram profile URL like https://t.me/yourname";
}

export const SOCIAL_PLATFORMS: PlatformConfig[] = [
  {
    key: "youtube",
    label: "YouTube",
    placeholder: "https://youtube.com/@yourname",
    hint: "Channel or handle URL",
    validate: validateYoutube,
    Icon: YoutubeIcon,
  },
  {
    key: "facebook",
    label: "Facebook",
    placeholder: "https://facebook.com/yourname",
    hint: "Profile URL",
    validate: validateFacebook,
    Icon: FacebookIcon,
  },
  {
    key: "x",
    label: "X",
    placeholder: "https://x.com/yourname",
    hint: "Profile URL (x.com or twitter.com)",
    validate: validateX,
    Icon: XIcon,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    placeholder: "https://linkedin.com/in/yourname",
    hint: "Profile URL",
    validate: validateLinkedin,
    Icon: LinkedinIcon,
  },
  {
    key: "telegram",
    label: "Telegram",
    placeholder: "https://t.me/yourname",
    hint: "Public username URL",
    validate: validateTelegram,
    Icon: TelegramIcon,
  },
];

export type SocialLinksRecord = Partial<Record<SocialPlatform, string>>;

export function hasAnySocialLinks(
  links: SocialLinksRecord | undefined | null,
): boolean {
  if (!links) return false;
  return SOCIAL_PLATFORMS.some((p) => {
    const v = links[p.key];
    return typeof v === "string" && v.length > 0;
  });
}
