import { Link } from "react-router-dom";

import DashboardShell from "../components/DashboardShell";

function BusinessDashboard() {
  return (
    <DashboardShell
      title="Business Dashboard"
      description="Manage your stores, products, inventory, and orders."
      roleLabel="Business Owner"
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Your business workspace is ready
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Business dashboard features are under construction. Set up your
          restaurant details in Business Profile to get started.
        </p>
        <Link
          to="/dashboard/business/profile"
          className="mt-5 inline-flex rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
        >
          Open Business Profile
        </Link>
      </section>
    </DashboardShell>
  );
}

export default BusinessDashboard;
