import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../../../contexts/AuthContext";
import { useCart } from "../../../contexts/CartContext";
import {
  CUSTOMER_CART,
  CUSTOMER_HOME,
  CUSTOMER_ORDERS,
  CUSTOMER_PROFILE,
  CUSTOMER_RESTAURANTS,
} from "../../../utils/customerPaths";
import { getDisplayName, getInitials } from "../../../utils/format";
import {
  BrandMark,
  ChevronDownIcon,
  LogOutIcon,
  MenuIcon,
  ReceiptIcon,
  ShoppingBagIcon,
  UserIcon,
} from "../../../components/common/Icons";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-3.5 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
    isActive
      ? "bg-brand-50 text-brand-600"
      : "text-navy-600 hover:bg-slate-100 hover:text-navy-900"
  }`;

function CustomerNavbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [dropdownOpen]);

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
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to={CUSTOMER_HOME}
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <BrandMark className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="text-base font-extrabold tracking-tight text-navy-900 sm:text-lg">
            Delivery<span className="text-brand-500">Platform</span>
          </span>
        </Link>

        <nav aria-label="Customer navigation" className="hidden items-center gap-1 lg:flex">
          <NavLink to={CUSTOMER_HOME} end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to={CUSTOMER_RESTAURANTS} className={navLinkClass}>
            Restaurants
          </NavLink>
          <NavLink to={CUSTOMER_ORDERS} className={navLinkClass}>
            My Orders
          </NavLink>
          <NavLink to={CUSTOMER_PROFILE} className={navLinkClass}>
            Profile
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to={CUSTOMER_CART}
            aria-label={`Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-navy-600 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            <ShoppingBagIcon />
            <span className="hidden text-sm font-semibold sm:inline">Cart</span>
            {itemCount > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-extrabold text-white shadow-sm ring-2 ring-white">
                {itemCount}
              </span>
            ) : null}
          </Link>

          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 py-1.5 pl-1.5 pr-3 transition hover:border-brand-200 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-xs font-extrabold text-white">
                {initials}
              </span>
              <span className="max-w-[130px] truncate text-sm font-semibold text-navy-900">
                {displayName}
              </span>
              <ChevronDownIcon
                className={`h-4 w-4 text-navy-400 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen ? (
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
                    {user?.role} account
                  </span>
                </div>
                <div className="p-1.5">
                  <Link
                    role="menuitem"
                    to={CUSTOMER_PROFILE}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-600 transition hover:bg-slate-100 hover:text-navy-900"
                  >
                    <UserIcon />
                    My Profile
                  </Link>
                  <Link
                    role="menuitem"
                    to={CUSTOMER_ORDERS}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-600 transition hover:bg-slate-100 hover:text-navy-900"
                  >
                    <ReceiptIcon />
                    My Orders
                  </Link>
                  <Link
                    role="menuitem"
                    to={CUSTOMER_CART}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-navy-600 transition hover:bg-slate-100 hover:text-navy-900"
                  >
                    <ShoppingBagIcon className="h-4 w-4" />
                    Shopping Cart
                  </Link>
                  <div className="my-1.5 h-px bg-slate-100" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setDropdownOpen(false);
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

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="customer-mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-600 transition hover:bg-slate-100 lg:hidden"
          >
            <MenuIcon className={mobileOpen ? "rotate-90 transition-transform" : "transition-transform"} />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="customer-mobile-menu"
          className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6 lg:hidden"
        >
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-xs font-extrabold text-white">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-navy-900">
                {displayName}
              </p>
              <p className="truncate text-xs text-navy-400">{user?.email}</p>
            </div>
          </div>
          <nav aria-label="Mobile customer navigation" className="flex flex-col gap-1">
            <NavLink to={CUSTOMER_HOME} end className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Home
            </NavLink>
            <NavLink to={CUSTOMER_RESTAURANTS} className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Restaurants
            </NavLink>
            <NavLink to={CUSTOMER_ORDERS} className={navLinkClass} onClick={() => setMobileOpen(false)}>
              My Orders
            </NavLink>
            <NavLink to={CUSTOMER_CART} className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Shopping Cart ({itemCount})
            </NavLink>
            <NavLink to={CUSTOMER_PROFILE} className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Profile
            </NavLink>
          </nav>
          <button
            type="button"
            onClick={() => void handleLogout()}
            disabled={isLoggingOut}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-4 py-2.5 text-sm font-bold text-brand-600 transition hover:bg-brand-100 disabled:opacity-60"
          >
            <LogOutIcon />
            {isLoggingOut ? "Signing out..." : "Logout"}
          </button>
        </div>
      ) : null}
    </header>
  );
}

export default CustomerNavbar;
