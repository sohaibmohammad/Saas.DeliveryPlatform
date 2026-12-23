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
          Business dashboard features are under construction. This page
          confirms that your account was authenticated and routed according to
          your role.
        </p>
      </section>
    </DashboardShell>
  );
}

export default BusinessDashboard;
