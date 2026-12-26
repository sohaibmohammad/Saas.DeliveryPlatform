import { Link } from "react-router-dom";

import { useAuth } from "../../../contexts/AuthContext";
import { DASHBOARD_PATHS } from "../../../utils/roleRouting";

const HOME_PATH = DASHBOARD_PATHS.Customer;

function Profile() {
  const { user, isAuthenticated } = useAuth();

  const details = [
    { label: "Email", value: user?.email ?? "Not available" },
    { label: "User ID", value: user?.id ?? "Not available" },
    { label: "Role", value: user?.role ?? "Not available" },
    { label: "Account status", value: isAuthenticated ? "Signed in" : "Signed out" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#F97316] ring-1 ring-orange-100">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
          Your account
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
          Profile
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#6B625B]">
          Details associated with your signed-in DeliveryPlatform account.
        </p>
      </div>

      <section className="rounded-3xl border border-orange-100 bg-white p-7 shadow-[0_12px_32px_-24px_rgba(36,36,36,0.25)] sm:p-10">
        <div className="flex items-center gap-4 border-b border-orange-100 pb-7">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F97316] text-xl font-bold text-white">
            {(user?.email ?? "?").charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg font-bold text-[#242424]">
              {user?.email ?? "Customer"}
            </p>
            <p className="text-sm text-[#6B625B]">{user?.role} account</p>
          </div>
        </div>

        <dl className="mt-7 grid gap-6 sm:grid-cols-2">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B625B]">
                {detail.label}
              </dt>
              <dd className="mt-1.5 break-words text-sm font-medium text-[#242424]">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <Link
            to={HOME_PATH}
            className="inline-flex items-center rounded-xl border border-orange-200 px-4 py-2.5 text-sm font-semibold text-[#F97316] transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40"
          >
            Back to Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Profile;
