import { SectionHeading } from "@/components/motion/SectionHeading";
import { Accordion } from "@/components/ui/accordion";
import { AskForm } from "./AskForm";
import { faqs } from "@/data/content";

export function Faq() {
  return (
    <section className="section bg-surface-2" aria-label="Frequently asked questions">
      <div className="container-site grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-10">
          <SectionHeading overline="FAQ" lines={["Less ordinary.", "More you."]} intro="Can't find your answer? Send us a note and a stylist will reply." />
          <AskForm />
        </div>
        <Accordion items={faqs.map((f) => ({ id: f.id, q: f.q, a: f.a }))} defaultValue={faqs[0].id} className="self-start" />
      </div>
    </section>
  );
}
