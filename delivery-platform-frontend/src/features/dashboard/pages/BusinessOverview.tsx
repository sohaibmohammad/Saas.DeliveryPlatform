import { Link } from "react-router-dom";

import { useAuth } from "../../../contexts/AuthContext";
import {
  ArrowRightIcon,
  BranchesIcon,
  ClockIcon,
  InfoIcon,
  PackageIcon,
  ReceiptIcon,
  SettingsIcon,
  StarIcon,
  StorefrontIcon,
  WalletIcon,
} from "../../../components/common/Icons";
import {
  MOCK_BUSINESS_QUICK_ACTIONS,
  MOCK_BUSINESS_RECENT_ORDERS,
  MOCK_BUSINESS_SUMMARY_STATS,
  type MockQuickAction,
  type MockRecentOrder,
  type MockSummaryStat,
} from "../../../mocks/businessOverview";
import { getDisplayName } from "../../../utils/format";
import { BUSINESS_HOME, BUSINESS_PROFILE } from "../../../utils/businessPaths";

const STAT_ICONS: Record<MockSummaryStat["icon"], typeof ReceiptIcon> = {
  orders: ReceiptIcon,
  revenue: WalletIcon,
  products: PackageIcon,
  rating: StarIcon,
};

const ACTION_ICONS: Record<MockQuickAction["icon"], typeof StorefrontIcon> = {
  profile: StorefrontIcon,
  branches: BranchesIcon,
  products: PackageIcon,
  orders: ReceiptIcon,
  settings: SettingsIcon,
};

const ORDER_STATUS_STYLES: Record<MockRecentOrder["status"], string> = {
  Preparing: "bg-amber-50 text-amber-700",
  "On the way": "bg-sky-50 text-sky-700",
  Delivered: "bg-emerald-50 text-emerald-700",
  Pending: "bg-slate-100 text-slate-600",
};

function BusinessOverview() {
  const { user } = useAuth();
  const displayName = getDisplayName(user?.email);

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-brand-600">
            Business Overview
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Welcome back, {displayName}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-600">
            Your restaurant management workspace is ready. Use the sidebar to
            explore your tools as each section becomes available.
          </p>
        </div>
        <Link
          to={BUSINESS_PROFILE}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20"
        >
          <StorefrontIcon className="h-4 w-4" />
          Restaurant Profile
        </Link>
      </section>

      <div
        role="note"
        className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800"
      >
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <span>
          Layout preview: the figures and orders below are clearly separated
          sample data for this visual phase only. They are not connected to the
          backend.
        </span>
      </div>

      <section aria-labelledby="overview-stats-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="overview-stats-heading"
            className="text-lg font-extrabold tracking-tight text-navy-900"
          >
            Dashboard Summary
          </h2>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-400">
            Sample data
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {MOCK_BUSINESS_SUMMARY_STATS.map((stat) => {
            const Icon = STAT_ICONS[stat.icon];
            return (
              <div
                key={stat.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy-400">
                    {stat.label}
                  </span>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                    <Icon />
                  </span>
                </div>
                <p className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-navy-400">
                  {stat.change}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="recent-orders-heading"
        className="rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
          <div>
            <h2
              id="recent-orders-heading"
              className="text-lg font-extrabold tracking-tight text-navy-900"
            >
              Recent Orders
            </h2>
            <p className="mt-0.5 text-xs text-navy-400">
              Illustrative layout with sample orders
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-400">
            Sample data
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-navy-400">
                <th className="px-5 py-3.5 sm:px-6">Order</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Items</th>
                <th className="px-4 py-3.5">Total</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right sm:px-6">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_BUSINESS_RECENT_ORDERS.map((order) => (
                <tr key={order.id} className="transition hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-bold text-navy-900 sm:px-6">
                    {order.id}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-navy-600">
                    {order.customer}
                  </td>
                  <td className="px-4 py-3.5 text-navy-600">{order.items}</td>
                  <td className="px-4 py-3.5 font-bold text-navy-900">
                    {order.total}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        ORDER_STATUS_STYLES[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-xs font-medium text-navy-400 sm:px-6">
                    <span className="inline-flex items-center gap-1.5">
                      <ClockIcon className="h-3.5 w-3.5" />
                      {order.time}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="quick-actions-heading">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2
            id="quick-actions-heading"
            className="text-lg font-extrabold tracking-tight text-navy-900"
          >
            Quick Actions
          </h2>
          <Link
            to={BUSINESS_HOME}
            className="text-xs font-bold text-brand-600 transition hover:text-brand-700"
          >
            Back to overview
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {MOCK_BUSINESS_QUICK_ACTIONS.map((action) => {
            const Icon = ACTION_ICONS[action.icon];
            return (
              <Link
                key={action.label}
                to={action.to}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-200 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-navy-900">
                      {action.label}
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-navy-400 group-hover:text-brand-500" />
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-navy-400">
                    {action.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default BusinessOverview;
