import type { ComponentType, SVGProps } from "react";
import { NavLink } from "react-router-dom";

import {
  BranchesIcon,
  CloseIcon,
  GridIcon,
  InventoryIcon,
  PackageIcon,
  PanelLeftIcon,
  ReceiptIcon,
  SettingsIcon,
  StorefrontIcon,
  TagIcon,
} from "../../../components/common/Icons";
import {
  BUSINESS_BRANCHES,
  BUSINESS_CATEGORIES,
  BUSINESS_HOME,
  BUSINESS_INVENTORY,
  BUSINESS_ORDERS,
  BUSINESS_PRODUCTS,
  BUSINESS_PROFILE,
  BUSINESS_SETTINGS,
} from "../../../utils/businessPaths";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface SidebarItem {
  label: string;
  to: string;
  icon: IconComponent;
  end?: boolean;
  soon?: boolean;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { label: "Overview", to: BUSINESS_HOME, icon: GridIcon, end: true },
  { label: "Restaurant Profile", to: BUSINESS_PROFILE, icon: StorefrontIcon },
  { label: "Branches", to: BUSINESS_BRANCHES, icon: BranchesIcon, soon: true },
  { label: "Categories", to: BUSINESS_CATEGORIES, icon: TagIcon, soon: true },
  { label: "Products", to: BUSINESS_PRODUCTS, icon: PackageIcon, soon: true },
  { label: "Inventory", to: BUSINESS_INVENTORY, icon: InventoryIcon, soon: true },
  { label: "Orders", to: BUSINESS_ORDERS, icon: ReceiptIcon, soon: true },
  { label: "Settings", to: BUSINESS_SETTINGS, icon: SettingsIcon, soon: true },
];

interface SidebarContentProps {
  collapsed: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
  showHeader: boolean;
  onClose?: () => void;
}

function SidebarContent({
  collapsed,
  onToggleCollapse,
  onNavigate,
  showHeader,
  onClose,
}: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col bg-white">
      {showHeader ? (
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-navy-400">
            Business Menu
          </span>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-navy-400 transition hover:bg-slate-100 hover:text-navy-900"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          ) : null}
        </div>
      ) : null}

      <nav
        aria-label="Business navigation"
        className={`flex-1 overflow-y-auto ${collapsed ? "px-2.5 py-5" : "px-3 py-5"}`}
      >
        <p
          className={`mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-400 ${
            collapsed ? "text-center" : "px-3"
          }`}
        >
          {collapsed ? "Menu" : "Management"}
        </p>
        <ul className="space-y-1">
          {SIDEBAR_ITEMS.map(({ label, to, icon: Icon, end, soon }) => (
            <li key={label}>
              <NavLink
                to={to}
                end={end}
                title={collapsed ? label : undefined}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `group relative flex items-center rounded-xl text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
                    collapsed ? "justify-center px-2 py-3" : "gap-3 px-3 py-2.5"
                  } ${
                    isActive
                      ? "bg-brand-50 text-brand-600"
                      : "text-navy-600 hover:bg-slate-100 hover:text-navy-900"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <span
                        className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-brand-500"
                        aria-hidden="true"
                      />
                    ) : null}
                    <Icon
                      className={`h-5 w-5 shrink-0 ${
                        isActive
                          ? "text-brand-500"
                          : "text-navy-400 group-hover:text-navy-600"
                      }`}
                    />
                    {!collapsed ? (
                      <>
                        <span className="min-w-0 flex-1 truncate">{label}</span>
                        {soon ? (
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy-400">
                            Soon
                          </span>
                        ) : null}
                      </>
                    ) : null}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {onToggleCollapse ? (
        <div className="border-t border-slate-100 p-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`flex w-full items-center rounded-xl text-sm font-semibold text-navy-600 transition hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
              collapsed ? "justify-center px-2 py-3" : "gap-3 px-3 py-2.5"
            }`}
          >
            <PanelLeftIcon
              className={`h-5 w-5 shrink-0 text-navy-400 transition-transform ${
                collapsed ? "rotate-180" : ""
              }`}
            />
            {!collapsed ? <span>Collapse menu</span> : null}
          </button>
        </div>
      ) : null}
    </div>
  );
}

interface BusinessSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function BusinessSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: BusinessSidebarProps) {
  return (
    <>
      <aside
        className={`hidden shrink-0 border-r border-slate-200 bg-white transition-[width] duration-200 lg:block ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent
            collapsed={collapsed}
            onToggleCollapse={onToggleCollapse}
            showHeader={false}
          />
        </div>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={onCloseMobile}
            className="absolute inset-0 bg-navy-950/50 backdrop-blur-[2px]"
          />
          <div className="relative flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl">
            <SidebarContent
              collapsed={false}
              onNavigate={onCloseMobile}
              showHeader
              onClose={onCloseMobile}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

export default BusinessSidebar;
