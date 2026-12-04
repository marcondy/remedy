"use client";

import { useState } from "react";
import { Pill, PrimaryButton, SecondaryButton } from "@/components/ui";

export type NostrSession = {
  display: string;
  npubShort: string;
  method: "extension" | "demo";
};

const DEMO_SESSION: NostrSession = {
  display: "marcel@remedy.app",
  npubShort: "npub1rem…y7k2",
  method: "demo",
};

export function NostrLoginBar({
  session,
  onOpenLogin,
  onLogout,
}: {
  session: NostrSession | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="sticky top-0 z-10 border-b border-black/[0.06] bg-[var(--mm-bg)]/95 px-4 py-2.5 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1d1d1f] text-[11px] font-bold text-white">
            N
          </span>
          {session ? (
            <div className="min-w-0">
              <div className="truncate text-[14px] font-semibold tracking-tight text-[var(--mm-ink)]">
                {session.display}
              </div>
              <div className="truncate text-[11px] text-[var(--mm-muted)]">{session.npubShort}</div>
            </div>
          ) : (
            <div className="min-w-0">
              <div className="text-[14px] font-semibold tracking-tight text-[var(--mm-ink)]">
                Nostr login
              </div>
              <div className="text-[11px] text-[var(--mm-muted)]">Publish & match as you</div>
            </div>
          )}
        </div>
        {session ? (
          <button
            type="button"
            onClick={onLogout}
            className="shrink-0 rounded-full bg-black/[0.06] px-3 py-1.5 text-[13px] font-semibold text-[var(--mm-ink)]"
          >
            Log out
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenLogin}
            className="shrink-0 rounded-full bg-[var(--mm-blue)] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[0_4px_12px_rgba(0,113,227,0.25)]"
          >
            Connect
          </button>
        )}
      </div>
    </div>
  );
}

export function NostrLoginSheet({
  open,
  onClose,
  onLogin,
}: {
  open: boolean;
  onClose: () => void;
  onLogin: (session: NostrSession) => void;
}) {
  const [busy, setBusy] = useState<"extension" | "demo" | null>(null);

  if (!open) return null;

  const connect = (method: "extension" | "demo") => {
    setBusy(method);
    window.setTimeout(() => {
      onLogin({
        ...DEMO_SESSION,
        method,
        display: method === "extension" ? "marcel@remedy.app" : "demo@remedy.app",
        npubShort: method === "extension" ? "npub1mar…e4f9" : "npub1dem…k2a1",
      });
      setBusy(null);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-4 sm:items-center">
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={onClose} />
      <div className="relative w-full max-w-[390px] rounded-[28px] bg-white p-5 shadow-[var(--mm-shadow-lg)] mm-enter">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Pill tone="gray">Nostr</Pill>
            <h2 className="mt-2 text-[24px] font-semibold tracking-tight">Sign in with Nostr</h2>
            <p className="mt-1 text-[14px] leading-relaxed text-[var(--mm-muted)]">
              Mock login for the demo — lists publish as your identity with fuzzy area, never exact home.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-black/[0.06] px-3 py-1 text-[14px] font-semibold"
          >
            Close
          </button>
        </div>

        <div className="mt-5 space-y-3">
          <PrimaryButton disabled={busy !== null} onClick={() => connect("extension")}>
            {busy === "extension" ? "Connecting…" : "Continue with extension"}
          </PrimaryButton>
          <SecondaryButton disabled={busy !== null} onClick={() => connect("demo")}>
            {busy === "demo" ? "Creating key…" : "Use demo key"}
          </SecondaryButton>
        </div>

        <p className="mt-4 text-center text-[12px] text-[var(--mm-muted)]">
          Shown as <span className="font-semibold text-[var(--mm-ink)]">name@org</span> — not raw npub in the UI.
        </p>
      </div>
    </div>
  );
}
