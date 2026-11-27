import { PageBanner } from "@/components/layout/PageBanner";
import { MotionLab } from "@/components/sections/MotionLab";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Motion tokens",
  description: "Live demos of every VELORA motion token: easings, durations, reveals, hovers, cards, overlays and reduced-motion fallbacks.",
  path: "/motion",
});

export default function MotionPage() {
  return (
    <>
      <PageBanner
        overline="Motion tokens"
        lines={["Calm by default.", "Lively on purpose."]}
        intro="Two easings, five durations and sixteen patterns, shared by every component. Each demo below uses the real tokens from lib/motion.ts; press Replay to run it again."
      />
      <section className="px-5 pb-32 lg:px-12" aria-label="Motion token demos">
        <div className="container-site">
          <MotionLab />
        </div>
      </section>
    </>
  );
}
