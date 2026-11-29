import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Clock3 } from "lucide-react";
import { cn } from "../../lib/format";

/* ---------- Logo ---------- */

export const Logo = ({
  to = "/",
  light = false,
  className,
}: {
  to?: string;
  light?: boolean;
  className?: string;
}) => (
  <Link to={to} className={cn("inline-flex items-center gap-2.5 group", className)}>
    <span className="relative grid size-9 place-items-center rounded-xl bg-linear-to-br from-brand-500 to-violet-600 shadow-glow transition-transform group-hover:rotate-6">
      <svg viewBox="0 0 24 24" fill="none" className="size-5 text-white" aria-hidden>
        <path
          d="M4 17c2.5-1 4-6 6-6s1 5 3 5 2.5-3.5 4-3.5c1 0 1.5 1 3 1"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M4 20.5h16" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
    <span className={cn("text-xl font-bold tracking-tight", light ? "text-white" : "text-slate-900")}>
      e<span className={light ? "text-brand-200" : "text-brand-600"}>Sign</span>
    </span>
  </Link>
);

/* ---------- Card ---------- */

export const Card = ({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) => (
  <div
    className={cn(
      "rounded-2xl border border-slate-200/80 bg-white shadow-soft",
      padded && "p-6",
      className
    )}
  >
    {children}
  </div>
);

export const CardHeader = ({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) => (
  <div className="mb-5 flex items-start justify-between gap-4">
    <div>
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
    </div>
    {action}
  </div>
);

/* ---------- Page header ---------- */

export const PageHeader = ({
  title,
  description,
  actions,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}) => (
  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
      {description && <p className="mt-1.5 text-slate-500">{description}</p>}
    </div>
    {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
  </div>
);

/* ---------- Status badge ---------- */

export const StatusBadge = ({ signed }: { signed: boolean }) =>
  signed ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
      <CheckCircle2 size={13} />
      Signed
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/15">
      <Clock3 size={13} />
      Pending
    </span>
  );

/* ---------- Empty state ---------- */

export const EmptyState = ({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 px-6 py-14 text-center">
    <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 [&>svg]:size-7">
      {icon}
    </div>
    <h3 className="text-base font-semibold text-slate-900">{title}</h3>
    {description && <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

/* ---------- Skeleton ---------- */

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse rounded-lg bg-slate-200/70", className)} />
);

/* ---------- Avatar ---------- */

export const Avatar = ({
  label,
  size = "md",
}: {
  label: string;
  size?: "sm" | "md" | "lg";
}) => (
  <span
    className={cn(
      "grid shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-500 to-violet-600 font-semibold text-white",
      size === "sm" && "size-8 text-xs",
      size === "md" && "size-10 text-sm",
      size === "lg" && "size-20 text-2xl"
    )}
  >
    {label}
  </span>
);
