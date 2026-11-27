import { SectionHeading } from "@/components/motion/SectionHeading";
import { LiyawelaDivider } from "@/components/illustrations/Patterns";
import { cn } from "@/lib/utils";

/** Overline + two-line headline banner reused by every inner page. */
export function PageBanner({
  overline,
  lines,
  intro,
  children,
  className,
}: {
  overline: string;
  lines: [string, string];
  intro?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("px-5 pb-16 pt-[calc(88px+64px)] lg:px-12 lg:pb-24 lg:pt-[calc(88px+112px)]", className)}>
      <div className="container-site">
        <SectionHeading as="h1" overline={overline} lines={lines} intro={intro} />
        {children ? <div className="mt-10">{children}</div> : null}
        <LiyawelaDivider className="mt-16" />
      </div>
    </section>
  );
}
