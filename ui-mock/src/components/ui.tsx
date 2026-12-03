import { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

export function PhoneShell({
  children,
  topSlot,
}: {
  children: ReactNode;
  topSlot?: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="relative overflow-hidden rounded-[40px] border border-black/10 bg-[var(--mm-surface)] shadow-[var(--mm-shadow-lg)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center pt-3">
          <div className="h-[28px] w-[118px] rounded-full bg-[#1d1d1f]" />
        </div>
        <div className="relative flex h-[820px] flex-col bg-[var(--mm-bg)] pt-12">
          {topSlot}
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function TopBar({
  title,
  onBack,
  trailing,
}: {
  title?: string;
  onBack?: () => void;
  trailing?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-5 pb-2 pt-1">
      <div className="flex min-w-[72px] items-center">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="rounded-full px-2 py-1 text-[17px] font-medium text-[var(--mm-blue)] transition hover:opacity-70"
          >
            ‹ Back
          </button>
        ) : (
          <span className="text-[17px] font-semibold tracking-tight text-[var(--mm-ink)]">
            Remedy
          </span>
        )}
      </div>
      <div className="text-center text-[17px] font-semibold tracking-tight text-[var(--mm-ink)]">
        {title}
      </div>
      <div className="flex min-w-[72px] justify-end">{trailing}</div>
    </div>
  );
}

export function Pill({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "green" | "gray" }) {
  const tones = {
    blue: "bg-[rgba(0,113,227,0.12)] text-[var(--mm-blue)]",
    green: "bg-[rgba(52,199,89,0.14)] text-[#248a3d]",
    gray: "bg-black/[0.06] text-[var(--mm-muted)]",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-semibold tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function PrimaryButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`w-full rounded-full bg-[var(--mm-blue)] px-5 py-3.5 text-[17px] font-semibold text-white shadow-[0_8px_20px_rgba(0,113,227,0.28)] transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`w-full rounded-full bg-black/[0.06] px-5 py-3.5 text-[17px] font-semibold text-[var(--mm-ink)] transition active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Field(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="w-full rounded-2xl border border-transparent bg-white px-4 py-3.5 text-[17px] text-[var(--mm-ink)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)] outline-none transition placeholder:text-[var(--mm-muted)] focus:shadow-[inset_0_0_0_2px_var(--mm-blue)]"
      {...props}
    />
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[22px] bg-white p-4 shadow-[var(--mm-shadow)] ring-1 ring-black/[0.04] ${className}`}>
      {children}
    </div>
  );
}
