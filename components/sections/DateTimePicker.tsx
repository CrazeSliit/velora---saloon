"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { upcomingDays, formatDate, fromISODate, periods, type Period } from "@/lib/booking";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent } from "@/components/ui/dialog";
import { useMediaQuery } from "@/lib/hooks";

/**
 * 6. Date/time picker = dropdown on desktop, bottom sheet on mobile.
 * Trigger is rendered by the caller (so it can sit inside the glowing field).
 */
export function PickerShell({
  open,
  onOpenChange,
  trigger,
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  trigger: React.ReactElement;
  title: string;
  children: React.ReactNode;
}) {
  const desktop = useMediaQuery("(min-width: 768px)", true);
  if (desktop) {
    return (
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>
        <PopoverContent className="w-[340px]" aria-label={title}>
          {children}
        </PopoverContent>
      </Popover>
    );
  }
  return (
    <>
      <span onClick={() => onOpenChange(true)} className="contents">
        {trigger}
      </span>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent open={open} onOpenChange={onOpenChange} side="bottom" title={title}>
          <div className="overflow-y-auto px-5 pb-4">
            <p className="mb-4 font-serif text-2xl">{title}</p>
            {children}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

export function DateGrid({ value, onChange, days = 21 }: { value: string; onChange: (d: string) => void; days?: number }) {
  const list = useMemo(() => upcomingDays(days), [days]);
  const month = formatDate(list[0], { month: "long", year: "numeric" });
  return (
    <div>
      <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-muted">From {month}</p>
      <div role="listbox" aria-label="Choose a date" className="grid grid-cols-7 gap-1.5">
        {list.map((d) => {
          const date = fromISODate(d);
          const selected = d === value;
          return (
            <button
              key={d}
              type="button"
              role="option"
              aria-selected={selected}
              aria-label={formatDate(d, { weekday: "long", day: "numeric", month: "long" })}
              onClick={() => onChange(d)}
              className={cn(
                "flex h-12 flex-col items-center justify-center rounded-xl text-[13px] font-semibold transition-colors",
                selected ? "bg-ink text-cream dark:bg-accent dark:text-accent-fg" : "hover:bg-surface-2",
              )}
            >
              <span className="text-[10px] font-bold uppercase opacity-70">{date.toLocaleDateString("en-GB", { weekday: "narrow" })}</span>
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PeriodList({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <div role="radiogroup" aria-label="Preferred time" className="flex flex-col gap-1.5">
      {periods.map((p) => (
        <button
          key={p.id}
          type="button"
          role="radio"
          aria-checked={value === p.id}
          onClick={() => onChange(p.id)}
          className={cn(
            "flex min-h-12 items-center justify-between rounded-xl px-4 text-left text-[14px] font-semibold transition-colors",
            value === p.id ? "bg-ink text-cream dark:bg-accent dark:text-accent-fg" : "hover:bg-surface-2",
          )}
        >
          {p.label}
          <span className="text-[12px] font-medium opacity-75">{p.range}</span>
        </button>
      ))}
    </div>
  );
}
