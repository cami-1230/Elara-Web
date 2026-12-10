import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Risk } from "@/lib/sst-data";

export const buttonStyles = cva(
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-card hover:bg-primary-strong hover:shadow-glow",
        outline:
          "border border-input bg-card text-foreground hover:border-primary/50 hover:bg-primary-soft",
        ghost: "px-3 text-primary hover:bg-primary-soft",
      },
      size: {
        sm: "min-h-10 px-3.5",
        md: "",
        lg: "min-h-12 px-6 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonStyles>) {
  return (
    <button type="button" className={cn(buttonStyles({ variant, size }), className)} {...props} />
  );
}

export const cardStyles = "rounded-2xl border border-border bg-card shadow-card";

type Tone = "canvas" | "surface";

const TONE: Record<Tone, string> = {
  canvas: "bg-background",
  surface: "bg-card",
};

export function Section({
  id,
  tone = "canvas",
  children,
  className,
}: {
  id: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} data-section={id} className={cn("border-t border-border", TONE[tone])}>
      <div
        className={cn(
          "@container mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  number,
  icon: Icon,
  title,
  description,
  aside,
}: {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 @4xl:flex-row @4xl:items-end @4xl:justify-between">
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary ring-1 ring-primary/15">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="eyebrow text-primary">Actividad {number}</p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}

const RISK_STYLES: Record<Risk, { badge: string; dot: string }> = {
  Alto: { badge: "bg-danger-soft text-danger ring-danger/20", dot: "bg-danger-solid" },
  Medio: { badge: "bg-warning-soft text-warning ring-warning/25", dot: "bg-warning-solid" },
  Bajo: { badge: "bg-success-soft text-success ring-success/20", dot: "bg-success-solid" },
};

export function RiskDot({ risk, className }: { risk: Risk; className?: string }) {
  return (
    <span
      className={cn("size-2.5 shrink-0 rounded-full", RISK_STYLES[risk].dot, className)}
      aria-hidden="true"
    />
  );
}

export function RiskBadge({ risk }: { risk: Risk }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ring-1 ring-inset",
        RISK_STYLES[risk].badge,
      )}
    >
      <RiskDot risk={risk} className="size-2" />
      Riesgo {risk}
    </span>
  );
}

export function ProgressRing({
  value,
  className,
  trackClassName = "stroke-primary-soft",
  barClassName = "stroke-primary",
  stroke = 7,
  children,
}: {
  value: number;
  className?: string;
  trackClassName?: string;
  barClassName?: string;
  stroke?: number;
  children?: ReactNode;
}) {
  const radius = 50 - stroke / 2 - 1;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(1, Math.max(0, value));
  return (
    <div className={cn("relative inline-flex shrink-0 items-center justify-center", className)}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className={trackClassName}
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped)}
          className={cn("transition-[stroke-dashoffset] duration-700 ease-out", barClassName)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}

export function ElaraLogo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <img
      src="/images/logo-elara-sst.png"
      alt="Logotipo ELARA SST"
      className={cn("object-contain", className)}
    />
  );
}

export function EmptyState({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-input bg-card px-6 py-10 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <p className="mt-4 font-semibold text-foreground">{title}</p>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}
