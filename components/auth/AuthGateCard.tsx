import Link from "next/link";
import { Lock, LogIn, UserPlus } from "lucide-react";

interface AuthGateCardProps {
  title: string;
  description: string;
  nextPath: string;
}

export function AuthGateCard({
  title,
  description,
  nextPath,
}: AuthGateCardProps) {
  const nextParam = encodeURIComponent(nextPath);

  return (
    <div className="mx-auto my-12 max-w-lg rounded-2xl border border-border-subtle bg-surface p-8 text-center shadow-lg">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
        <Lock className="h-7 w-7" />
      </div>
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href={`/login?next=${nextParam}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <LogIn className="h-4 w-4" />
          Log In
        </Link>
        <Link
          href={`/register?next=${nextParam}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50"
        >
          <UserPlus className="h-4 w-4" />
          Create Account
        </Link>
      </div>
    </div>
  );
}
