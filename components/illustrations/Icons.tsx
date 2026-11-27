import type { SVGProps } from "react";

/** VELORA custom icon set — 24px grid, 1.5px stroke, round caps. */
type IconProps = SVGProps<SVGSVGElement> & { title?: string };

function Base({ title, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {children}
    </svg>
  );
}

export const ScissorsIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="18" r="3" />
    <path d="M8.1 15.9 20 4M15.9 15.9 4 4" />
  </Base>
);
export const CombIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.5 6.5h17v4h-17zM6 10.5V18M9 10.5V18M12 10.5V18M15 10.5V18M18 10.5V18" />
  </Base>
);
export const DryerIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M14 6H7a4 4 0 0 0 0 8h7l4 2V4l-4 2ZM9 14l1 7h3l-1-7M20.5 7h1.5M20.5 10h1.5M20.5 13h1.5" />
  </Base>
);
export const PolishIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M9.5 3h5v5h-5zM7 8h10a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1ZM10 13h4" />
  </Base>
);
export const LotusIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 5c2 2.5 2 6.5 0 10-2-3.5-2-7.5 0-10ZM12 15c-3.5 0-6.5-2-8-6 3.5 0 6.5 2 8 6ZM12 15c3.5 0 6.5-2 8-6-3.5 0-6.5 2-8 6ZM4 19h16" />
  </Base>
);
export const LeafIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15ZM5 19l8-8" />
  </Base>
);
export const CalendarIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
  </Base>
);
export const ChairIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M7.5 3.5h9v7h-9zM5 10.5h14v3H5zM12 13.5V18M7 20.5h10M5.5 10.5V8M18.5 10.5V8" />
  </Base>
);

export const iconMap = {
  scissors: ScissorsIcon,
  comb: CombIcon,
  dryer: DryerIcon,
  polish: PolishIcon,
  lotus: LotusIcon,
  leaf: LeafIcon,
  calendar: CalendarIcon,
  chair: ChairIcon,
} as const;
export type IconName = keyof typeof iconMap;

/* Social marks (simplified, monochrome) */
export const InstagramIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </Base>
);
export const FacebookIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M14 21v-7.5h2.6l.4-3H14V8.8c0-.9.3-1.5 1.5-1.5H17V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.7 1.4-3.7 3.9v2.1H8.5v3H11V21" />
  </Base>
);
export const TikTokIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.3 4.3 5 4.5" />
  </Base>
);
export const WhatsAppIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7Z" />
    <path d="M9 9.5c0 2.8 2.7 5.5 5.5 5.5l1.2-1.4-1.9-.9-.8.8c-1-.4-1.9-1.3-2.3-2.3l.8-.8-.9-1.9L9 9.5Z" />
  </Base>
);
