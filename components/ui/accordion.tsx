"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** 10. Accordions: height 400ms (Radix content height var), "+" rotates to "×". */
export function Accordion({
  items,
  defaultValue,
  className,
}: {
  items: { id: string; q: string; a: React.ReactNode }[];
  defaultValue?: string;
  className?: string;
}) {
  return (
    <AccordionPrimitive.Root type="single" collapsible defaultValue={defaultValue} className={cn("border-b border-line", className)}>
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.id} value={item.id} className="border-t border-line">
          <AccordionPrimitive.Header asChild>
            <h3>
              <AccordionPrimitive.Trigger className="group flex min-h-11 w-full items-center justify-between gap-6 py-6 text-left font-serif text-[19px] leading-snug text-fg md:text-[22px]">
                {item.q}
                <span
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line transition-[transform,border-color] duration-[var(--dur-400)] ease-[var(--ease-standard)] group-hover:border-fg group-data-[state=open]:rotate-45"
                  aria-hidden="true"
                >
                  <Plus className="size-5" strokeWidth={1.5} />
                </span>
              </AccordionPrimitive.Trigger>
            </h3>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-[acc-up_400ms_cubic-bezier(0.22,1,0.36,1)] data-[state=open]:animate-[acc-down_400ms_cubic-bezier(0.22,1,0.36,1)]">
            <div className="max-w-xl pb-7 leading-relaxed text-muted">{item.a}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
