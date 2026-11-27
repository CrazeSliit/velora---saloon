"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu, UserRound, X } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { ButtonLink, TextRoll } from "@/components/ui/button";
import { Sheet, SheetContent, SheetClose } from "@/components/ui/dialog";
import { mainNav, footerNav } from "@/data/content";
import { cn } from "@/lib/utils";
import { transition, duration, easing } from "@/lib/motion";
import { siteConfig } from "@/site.config";

/**
 * Sticky header — transparent over the home hero, then solid + shadow and shrinks 88→64px.
 * On mobile it hides while scrolling down and returns on scroll up.
 */
export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const mobile = window.innerWidth < 1024;
      setHidden(mobile && y > lastY.current && y > 140);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || !isHome;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-100%" : "0%", height: scrolled ? 64 : 88 }}
        transition={transition.standard}
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex items-center border-b transition-[background-color,box-shadow,border-color] duration-[var(--dur-400)]",
          solid
            ? "border-line bg-bg/90 shadow-[0_10px_30px_-20px_rgb(30_26_29/0.35)] backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="container-site flex items-center gap-6 px-5 lg:px-12">
          <Link href="/" aria-label={`${siteConfig.fullName}, home`} className="shrink-0 rounded-lg text-[15px]">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="ml-6 hidden items-center gap-7 xl:flex">
            {mainNav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("group rounded-md text-[14px] font-semibold", active ? "text-accent-text" : "text-fg")}
                >
                  <TextRoll>{item.label}</TextRoll>
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/account"
              aria-label="Your account"
              className="hidden size-11 items-center justify-center rounded-full border border-line text-fg transition-colors hover:bg-surface-2 sm:inline-flex"
            >
              <UserRound className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <ButtonLink href="/book" size="sm" className="hidden h-11 sm:inline-flex">
              Book appointment
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg xl:hidden"
            >
              <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu = full-screen sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent open={open} onOpenChange={setOpen} side="full" title="Menu" className="rounded-none border-0">
          <div className="flex h-[72px] items-center justify-between px-5">
            <Logo className="text-[15px]" />
            <SheetClose className="inline-flex size-11 items-center justify-center rounded-full border border-line" aria-label="Close menu">
              <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </SheetClose>
          </div>
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6">
            {[...mainNav.slice(0, 3), mainNav[3], mainNav[5], mainNav[6], ...footerNav.filter((f) => ["Stylists", "Gallery", "Journal", "Contact"].includes(f.label))].map(
              (item, i) => (
                <motion.div
                  key={`${item.label}-${i}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.lg, ease: easing.standard, delay: 0.1 + i * 0.05 }}
                >
                  <Link href={item.href} className="block py-1.5 font-serif text-[clamp(2rem,9vw,3rem)] leading-tight text-fg">
                    {item.label}
                  </Link>
                </motion.div>
              ),
            )}
          </nav>
          <div className="flex gap-3 border-t border-line p-5">
            <ButtonLink href="/book" className="flex-1" arrow>
              Book appointment
            </ButtonLink>
            <ButtonLink href="/account" variant="outline" size="md" aria-label="Your account">
              Account
            </ButtonLink>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
