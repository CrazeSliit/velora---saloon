import { CountUp } from "@/components/motion/CountUp";
import { stats } from "@/data/content";

export function Stats() {
  return (
    <section aria-label="VELORA in numbers" className="px-5 pb-24 lg:px-12 lg:pb-40">
      <div className="container-site grid gap-10 border-t border-line pt-14 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-serif text-[clamp(3.5rem,8vw,7rem)] font-light leading-none tracking-tight">
              <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <p className="mt-3 font-semibold text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
