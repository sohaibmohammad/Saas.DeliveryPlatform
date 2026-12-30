import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../../contexts/AuthContext";
import {
  BrandMark,
  ChevronDownIcon,
  LogOutIcon,
  MenuIcon,
  SettingsIcon,
  StorefrontIcon,
} from "../../../components/common/Icons";
import { getDisplayName, getInitials } from "../../../utils/format";
import { BUSINESS_PROFILE, BUSINESS_SETTINGS } from "../../../utils/businessPaths";

interface BusinessNavbarProps {
  onOpenMobileMenu: () => void;
}

function BusinessNavbar({ onOpenMobileMenu }: BusinessNavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  };

  const displayName = getDisplayName(user?.email);
  const initials = getInitials(user?.email);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-navy-600 transition hover:bg-slate-100 lg:hidden"
          >
            <MenuIcon />
          </button>

          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            <BrandMark className="h-9 w-9 shrink-0" />
            <span className="truncate text-base font-extrabold tracking-tight text-navy-900 sm:text-lg">
              Delivery<span className="text-brand-500">Platform</span>
            </span>
          </Link>
          <span className="hidden rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-600 sm:inline-flex">
            Business
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 py-1.5 pl-1.5 pr-2.5 transition hover:border-brand-200 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 sm:pr-3"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-xs font-extrabold text-white">
                {initials}
              </span>
              <span className="hidden max-w-[150px] truncate text-sm font-semibold text-navy-900 md:inline">
                {displayName}
              </span>
              <ChevronDownIcon
                className={`h-4 w-4 text-navy-400 transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen ? (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_45px_-20px_rgba(17,28,51,0.35)]"
              >
                <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-3.5">
                  <p className="truncate text-sm font-bold text-navy-900">
                    {displayName}
                  </p>
                  <p className="truncate text-xs text-navy-400">{user?.email}</p>
                  <span className="mt-2 inline-flex rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-600">
                    {user?.role ?? "BusinessOwner"} account
                  </span>
                </div>
                <div className="p-1.5">
                  <Link
                    role="menuitem"
                    to={BUSINESS_PROFILE}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-600 transition hover:bg-slate-100 hover:text-navy-900"
                  >
                    <StorefrontIcon className="h-4 w-4" />
                    Restaurant Profile
                  </Link>
                  <Link
                    role="menuitem"
                    to={BUSINESS_SETTINGS}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-600 transition hover:bg-slate-100 hover:text-navy-900"
                  >
                    <SettingsIcon className="h-4 w-4" />
                    Settings
                  </Link>
                  <div className="my-1.5 h-px bg-slate-100" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      void handleLogout();
                    }}
                    disabled={isLoggingOut}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-600 transition hover:bg-brand-50 disabled:opacity-60"
                  >
                    <LogOutIcon />
                    {isLoggingOut ? "Signing out..." : "Logout"}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

export default BusinessNavbar;
