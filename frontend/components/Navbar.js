import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { clearAuthSession, getAuthSession } from "../services/api";

const links = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" }
];

export default function Navbar() {
  const [auth, setAuth] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const refreshAuth = () => setAuth(getAuthSession());
    refreshAuth();

    window.addEventListener("storage", refreshAuth);
    window.addEventListener("mednova-ai-auth-changed", refreshAuth);
    return () => {
      window.removeEventListener("storage", refreshAuth);
      window.removeEventListener("mednova-ai-auth-changed", refreshAuth);
    };
  }, []);

  useEffect(() => {
    const onDocumentClick = (event) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", onDocumentClick);
    return () => document.removeEventListener("mousedown", onDocumentClick);
  }, []);

  const onSignOut = () => {
    clearAuthSession();
    setMenuOpen(false);
  };

  const userName = auth?.user?.name || "User";
  const userEmail = auth?.user?.email || "No email";
  const avatarLetter = userName.trim().charAt(0).toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-primary to-accent shadow-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
          MedNova AI
        </Link>
        <div className="flex items-center gap-3 text-sm text-white md:gap-5 md:text-base">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 transition-all duration-300 hover:bg-white/20 hover:text-white font-semibold"
            >
              {item.label}
            </Link>
          ))}

          {auth?.user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="User menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/70 bg-accent/15 text-sm font-bold text-accent transition-all duration-300 hover:bg-accent/25"
              >
                {avatarLetter}
              </button>

              {menuOpen ? (
                <div className="absolute right-0 mt-3 w-64 rounded-xl border border-primary/30 bg-card p-4 text-textMain shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/30 text-base font-bold text-accent">
                      {avatarLetter}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{userName}</p>
                      <p className="truncate text-xs text-textSecondary">{userEmail}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onSignOut}
                    className="mt-4 w-full rounded-lg bg-gradient-to-r from-primary to-accent px-3 py-2 text-sm font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
                  >
                    Sign Out
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <Link href="/signup" className="rounded-md border border-white px-2 py-1 text-white transition-all duration-300 hover:bg-white/20 font-semibold">
              Sign Up
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
