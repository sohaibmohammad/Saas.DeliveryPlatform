import { Link, NavLink, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

import { useAuth } from "../../../contexts/AuthContext";
import { USER_ROLES } from "../../../utils/roleRouting";

interface DashboardShellProps {
  title: string;
  description: string;
  roleLabel: string;
  children: ReactNode;
}

function DashboardShell({
  title,
  description,
  roleLabel,
  children,
}: DashboardShellProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white"
              aria-hidden="true"
            >
              DP
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              DeliveryPlatform
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {user?.role === USER_ROLES.BusinessOwner ? (
              <NavLink
                to="/dashboard/business/profile"
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                Business Profile
              </NavLink>
            ) : null}
            <span className="hidden rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 sm:inline-flex">
              {roleLabel}
            </span>
            <span className="hidden text-sm text-slate-600 md:inline">
              {user?.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
        </div>
        {children}
      </main>
    </div>
  );
}

export default DashboardShell;
