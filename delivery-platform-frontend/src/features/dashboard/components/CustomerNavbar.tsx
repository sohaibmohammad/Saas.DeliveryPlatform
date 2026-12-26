import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../../../contexts/AuthContext";
import { DASHBOARD_PATHS } from "../../../utils/roleRouting";
import { BrandMark } from "../../auth/components/AuthIcons";

const HOME_PATH = DASHBOARD_PATHS.Customer;
const RESTAURANTS_PATH = `${HOME_PATH}/restaurants`;
const PROFILE_PATH = `${HOME_PATH}/profile`;

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40 ${
    isActive
      ? "bg-orange-50 text-[#F97316]"
      : "text-[#6B625B] hover:bg-orange-50/60 hover:text-[#242424]"
  }`;

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2.5 3.5h2.2l2.1 10.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6l1.3-6.4H6" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {open ? <path d="M5 5 19 19M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

function CustomerNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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

  const userInitial = (user?.email ?? "?").charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-orange-100/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to={HOME_PATH}
          className="flex shrink-0 items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40"
        >
          <BrandMark />
          <span className="text-base font-bold tracking-tight text-[#242424] sm:text-lg">
            DeliveryPlatform
          </span>
        </Link>

        <nav aria-label="Customer navigation" className="hidden items-center gap-1 md:flex">
          <NavLink to={HOME_PATH} end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to={RESTAURANTS_PATH} className={navLinkClass}>
            Restaurants
          </NavLink>
          <NavLink to={PROFILE_PATH} className={navLinkClass}>
            Profile
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            aria-label="Shopping cart"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-[#6B625B] transition hover:border-orange-200 hover:bg-orange-50 hover:text-[#F97316] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40"
          >
            <CartIcon />
          </button>

          <Link
            to={PROFILE_PATH}
            className="flex max-w-[200px] items-center gap-2.5 rounded-xl border border-stone-200 px-2.5 py-1.5 transition hover:border-orange-200 hover:bg-orange-50/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40"
            title={user?.email}
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-xs font-bold text-white">
              {userInitial}
            </span>
            <span className="truncate text-sm font-medium text-[#242424]">
              {user?.email}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => void handleLogout()}
            disabled={isLoggingOut}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 px-3.5 py-2 text-sm font-semibold text-[#6B625B] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogoutIcon />
            {isLoggingOut ? "Signing out..." : "Logout"}
          </button>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="customer-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-[#6B625B] transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40 md:hidden"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {menuOpen ? (
        <div
          id="customer-mobile-menu"
          className="border-t border-orange-100 bg-white px-4 py-4 sm:px-6 md:hidden"
        >
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#FFF9F3] px-3 py-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-xs font-bold text-white">
              {userInitial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#242424]">
                {user?.email}
              </p>
              <p className="text-xs text-[#6B625B]">Customer account</p>
            </div>
            <button
              type="button"
              aria-label="Shopping cart"
              className="ml-auto inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-200 text-[#6B625B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40"
            >
              <CartIcon />
            </button>
          </div>

          <nav aria-label="Mobile customer navigation" className="flex flex-col gap-1">
            <NavLink
              to={HOME_PATH}
              end
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to={RESTAURANTS_PATH}
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Restaurants
            </NavLink>
            <NavLink
              to={PROFILE_PATH}
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Profile
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={() => void handleLogout()}
            disabled={isLoggingOut}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-semibold text-[#6B625B] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogoutIcon />
            {isLoggingOut ? "Signing out..." : "Logout"}
          </button>
        </div>
      ) : null}
    </header>
  );
}

export default CustomerNavbar;
