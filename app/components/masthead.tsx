"use client";

import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

interface MastheadProps {
  signedIn: boolean;
  onSignOut: () => void;
}

const QUIET_LINK =
  "inline-flex min-h-11 items-center px-2 text-sm font-semibold text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline";

export function Masthead({ signedIn, onSignOut }: MastheadProps) {
  return (
    <header className="flex items-center justify-between gap-3 py-5">
      <span className="font-display text-lg font-extrabold sm:hidden">S&amp;C</span>
      <nav className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        {signedIn ? (
          <button type="button" className={QUIET_LINK} onClick={onSignOut}>
            Log out
          </button>
        ) : (
          <Link href="/login" className={QUIET_LINK}>
            Log in
          </Link>
        )}
      </nav>
    </header>
  );
}
