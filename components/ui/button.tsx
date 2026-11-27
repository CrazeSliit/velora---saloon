import * as React from "react";
import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 4. Buttons: fill wipe on outline buttons, arrow nudges 4px, press scale 0.97.
 * 3. Text roll on labels (duplicate label slides up and swaps, 250ms).
 */
export const buttonVariants = cva(
  "group relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans font-bold tracking-tight transition-[transform,background-color,color,box-shadow,border-color] duration-[var(--dur-250)] ease-[var(--ease-standard)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold",
  {
    variants: {
      variant: {
        primary: "bg-accent text-accent-fg hover:shadow-[0_10px_30px_-12px_var(--accent-glow)]",
        outline: "btn-wipe border-[1.5px] border-fg text-fg hover:text-bg",
        ghost: "text-fg hover:bg-surface-2",
        dark: "bg-ink text-cream hover:bg-[#2c2629] dark:bg-cream dark:text-ink dark:hover:bg-white",
        light: "btn-wipe border-[1.5px] border-cream/70 text-cream hover:text-ink [&]:before:bg-cream",
      },
      size: {
        sm: "h-10 px-4 text-[13px]",
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-[15px]",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type RollProps = { children: React.ReactNode };
/** Duplicates a text label for the roll-up hover effect. */
export function TextRoll({ children }: RollProps) {
  return (
    <span className="text-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

function Content({ children, arrow }: { children: React.ReactNode; arrow?: boolean }) {
  return (
    <>
      {typeof children === "string" ? <TextRoll>{children}</TextRoll> : children}
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-[var(--dur-250)] ease-[var(--ease-standard)] group-hover:translate-x-1"
          strokeWidth={1.75}
        />
      ) : null}
    </>
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  arrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, asChild, arrow, children, ...props },
  ref,
) {
  if (asChild) {
    return (
      <Slot ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props}>
        {children}
      </Slot>
    );
  }
  return (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  );
});

type ButtonLinkProps = React.ComponentProps<typeof Link> & VariantProps<typeof buttonVariants> & { arrow?: boolean };

export function ButtonLink({ className, variant, size, arrow, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <Content arrow={arrow}>{children}</Content>
    </Link>
  );
}
