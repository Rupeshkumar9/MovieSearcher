"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, LogIn, UserPlus, X } from "lucide-react";
import { useUser } from "@/components/providers/UserProvider";

export function LoginPromptModal() {
  const { loginPrompt, closeLoginPrompt } = useUser();
  const pathname = usePathname();

  if (!loginPrompt.open) {
    return null;
  }

  const nextParam = encodeURIComponent(pathname || "/");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-prompt-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-border-subtle bg-surface p-6 shadow-2xl">
        <button
          type="button"
          onClick={closeLoginPrompt}
          aria-label="Close login prompt"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Lock className="h-6 w-6" />
        </div>

        <h2
          id="login-prompt-title"
          className="text-xl font-bold text-foreground"
        >
          Please Log In
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {loginPrompt.message ||
            "Please log in to save favorites and manage your watchlist."}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/login?next=${nextParam}`}
            onClick={closeLoginPrompt}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <LogIn className="h-4 w-4" />
            Log In
          </Link>
          <Link
            href={`/register?next=${nextParam}`}
            onClick={closeLoginPrompt}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50"
          >
            <UserPlus className="h-4 w-4" />
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
