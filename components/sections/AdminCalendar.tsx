"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { toast } from "sonner";
import { GripVertical } from "lucide-react";
import { adminAppointments, type AdminAppointment, type AdminStatus } from "@/data/account";
import { stylists } from "@/data/stylists";
import { cn } from "@/lib/utils";

const ROW = 48; // px per 30-min slot
const SLOTS = 20; // 09:00 → 19:00
const START_HOUR = 9;
const ease = [0.22, 1, 0.36, 1] as const;

const slotLabel = (i: number) => {
  const mins = START_HOUR * 60 + i * 30;
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
};

const nextStatus: Record<AdminStatus, AdminStatus> = { Booked: "Arrived", Arrived: "Done", Done: "Booked" };
const statusClass: Record<AdminStatus, string> = {
  Booked: "bg-blush text-ink",
  Arrived: "bg-gold text-ink",
  Done: "bg-sage text-ink",
};

function Block({
  appt,
  col,
  colWidth,
  onMove,
  onStatus,
}: {
  appt: AdminAppointment;
  col: number;
  colWidth: number;
  onMove: (id: string, dCol: number, dSlot: number) => boolean;
  onStatus: (id: string) => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [dragging, setDragging] = useState(false);

  const end = (_: unknown, info: PanInfo) => {
    setDragging(false);
    const dCol = Math.round(info.offset.x / colWidth);
    const dSlot = Math.round(info.offset.y / ROW);
    const ok = (dCol !== 0 || dSlot !== 0) && onMove(appt.id, dCol, dSlot);
    // Snap: glide to the nearest slot (or back), 200ms, then commit
    const tx = ok ? dCol * colWidth : 0;
    const ty = ok ? dSlot * ROW : 0;
    Promise.all([animate(x, tx, { duration: 0.2, ease }), animate(y, ty, { duration: 0.2, ease })]).then(() => {
      if (ok) {
        x.set(0);
        y.set(0);
      }
    });
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0}
      onDragStart={() => setDragging(true)}
      onDragEnd={end}
      style={{ x, y, top: appt.start * ROW + 2, left: col * colWidth + 4, width: colWidth - 8, height: appt.slots * ROW - 4 }}
      className={cn(
        "absolute z-10 flex cursor-grab gap-1 overflow-hidden rounded-xl border border-line bg-surface text-left shadow-sm transition-shadow duration-150 active:cursor-grabbing",
        appt.slots === 1 ? "flex-row items-center justify-between px-2.5 py-1" : "flex-col p-2.5",
        dragging && "z-20 shadow-[var(--shadow)]",
      )}
    >
      <div className={cn("flex min-w-0 items-start justify-between gap-1", appt.slots === 1 && "flex-1")}>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-bold">{appt.client}</span>
          <span className="block truncate text-[12px] text-muted">
            {appt.service} · {slotLabel(appt.start)}
          </span>
        </span>
        {appt.slots > 1 ? <GripVertical className="size-4 shrink-0 text-muted" aria-hidden="true" /> : null}
      </div>
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => onStatus(appt.id)}
        aria-label={`${appt.client}: status ${appt.status}. Change to ${nextStatus[appt.status]}`}
        className={cn(appt.slots > 1 && "mt-auto", "inline-flex h-7 w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-bold transition-colors duration-200", statusClass[appt.status])}
      >
        {appt.status === "Done" ? (
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <motion.path d="M3 8.5 6.5 12 13 4.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25, ease }} />
          </svg>
        ) : null}
        {appt.status}
      </button>
    </motion.div>
  );
}

/** Admin calendar: drag-to-reschedule with snapping, status chips, toast feedback. Subtle 150–250ms motion only. */
export function AdminCalendar() {
  const [appts, setAppts] = useState(adminAppointments);
  const gridRef = useRef<HTMLDivElement>(null);
  const [colWidth, setColWidth] = useState(180);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setColWidth(Math.max(150, el.clientWidth / stylists.length)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const move = (id: string, dCol: number, dSlot: number) => {
    const a = appts.find((x) => x.id === id);
    if (!a) return false;
    const colIdx = stylists.findIndex((s) => s.slug === a.stylist);
    const newCol = colIdx + dCol;
    const newStart = a.start + dSlot;
    if (newCol < 0 || newCol >= stylists.length || newStart < 0 || newStart + a.slots > SLOTS) {
      toast.error("That time is outside opening hours");
      return false;
    }
    const target = stylists[newCol];
    const clash = appts.some((o) => o.id !== id && o.stylist === target.slug && newStart < o.start + o.slots && o.start < newStart + a.slots);
    if (clash) {
      toast.error(`${target.firstName} is busy then`, { description: "Pick another slot or stylist." });
      return false;
    }
    setAppts((list) => list.map((x) => (x.id === id ? { ...x, stylist: target.slug, start: newStart } : x)));
    toast.success(`${a.client} moved`, { description: `${slotLabel(newStart)} with ${target.firstName}` });
    return true;
  };

  const cycle = (id: string) => {
    setAppts((list) =>
      list.map((x) => {
        if (x.id !== id) return x;
        const status = nextStatus[x.status];
        if (status === "Done") toast.success(`${x.client} is done`, { description: `${x.service} completed` });
        return { ...x, status };
      }),
    );
  };

  const load = stylists.map((s) => appts.filter((a) => a.stylist === s.slug).reduce((n, a) => n + a.slots, 0));

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_280px]">
      <div className="overflow-x-auto rounded-[24px] border border-line bg-surface">
        <div className="min-w-[860px]">
          <div className="grid grid-cols-[64px_1fr] border-b border-line">
            <span />
            <div className="grid" style={{ gridTemplateColumns: `repeat(${stylists.length}, minmax(0, 1fr))` }}>
              {stylists.map((s) => (
                <div key={s.slug} className="border-l border-line px-3 py-3">
                  <p className="text-[13px] font-bold">{s.name}</p>
                  <p className="text-[12px] text-muted">{s.role}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-[64px_1fr]">
            <div>
              {Array.from({ length: SLOTS }, (_, i) => (
                <div key={i} className="h-12 pr-2 pt-1 text-right text-[11px] tabular-nums text-muted">
                  {i % 2 === 0 ? slotLabel(i) : ""}
                </div>
              ))}
            </div>
            <div ref={gridRef} className="relative" style={{ height: SLOTS * ROW }}>
              {Array.from({ length: SLOTS }, (_, i) => (
                <div key={i} className={cn("absolute inset-x-0 border-t", i % 2 === 0 ? "border-line" : "border-line/50 border-dashed")} style={{ top: i * ROW }} />
              ))}
              {stylists.map((s, i) => (
                <div key={s.slug} className="absolute inset-y-0 border-l border-line" style={{ left: i * colWidth }} />
              ))}
              {appts.map((a) => (
                <Block key={a.id} appt={a} col={stylists.findIndex((s) => s.slug === a.stylist)} colWidth={colWidth} onMove={move} onStatus={cycle} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <aside className="flex flex-col gap-4" aria-label="Stylist schedules">
        <h2 className="font-serif text-2xl">Today&apos;s schedules</h2>
        <ul className="flex flex-col gap-3">
          {stylists.map((s, i) => (
            <li key={s.slug} className="rounded-2xl border border-line bg-surface p-4">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">{s.firstName}</span>
                <span className="tabular-nums text-muted">{Math.round((load[i] / SLOTS) * 100)}% booked</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                <motion.div className="h-full rounded-full bg-accent" animate={{ width: `${(load[i] / SLOTS) * 100}%` }} transition={{ duration: 0.25, ease }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 text-[12px] font-bold">
          {(["Booked", "Arrived", "Done"] as const).map((s) => (
            <span key={s} className={cn("rounded-full px-2.5 py-1", statusClass[s])}>
              {s}
            </span>
          ))}
        </div>
        <p className="text-sm text-muted">Drag a booking to move it; it snaps to 30-minute slots. Tap a status chip to advance it.</p>
      </aside>
    </div>
  );
}
