import DashboardShell from "../components/DashboardShell";

function CustomerDashboard() {
  return (
    <DashboardShell
      title="Customer Dashboard"
      description="Track your orders and manage your deliveries."
      roleLabel="Customer"
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Your dashboard is ready
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Customer dashboard features are under construction. This page
          confirms that your account was authenticated and routed according to
          your role.
        </p>
      </section>
    </DashboardShell>
  );
}

export default CustomerDashboard;
