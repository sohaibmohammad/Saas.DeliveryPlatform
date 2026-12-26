import { Link } from "react-router-dom";

import { useAuth } from "../../../contexts/AuthContext";
import { DASHBOARD_PATHS } from "../../../utils/roleRouting";

const RESTAURANTS_PATH = `${DASHBOARD_PATHS.Customer}/restaurants`;

function getGreetingName(email: string | undefined): string {
  if (!email) return "there";
  const localPart = email.split("@")[0]?.replace(/[._-]+/g, " ").trim();
  if (!localPart) return "there";
  return localPart
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function CustomerDashboard() {
  const { user } = useAuth();
  const displayName = getGreetingName(user?.email);

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-white p-7 shadow-[0_12px_32px_-24px_rgba(36,36,36,0.25)] ring-1 ring-orange-100/80 sm:p-10">
        <p className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#F97316] ring-1 ring-orange-100">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
          Customer Dashboard
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
          Welcome back, {displayName}!
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#6B625B]">
          Your DeliveryPlatform account is ready. Explore restaurants, discover
          your next favorite meal, and manage your profile from one place.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to={RESTAURANTS_PATH}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.65)] transition hover:bg-[#EA580C] focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/20"
          >
            Explore Restaurants
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      <section aria-labelledby="discovery-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="discovery-heading"
              className="text-xl font-bold tracking-tight text-[#242424] sm:text-2xl"
            >
              Restaurant Discovery
            </h2>
            <p className="mt-1 text-sm text-[#6B625B]">
              Find great food near you, delivered fresh to your door.
            </p>
          </div>
          <Link
            to={RESTAURANTS_PATH}
            className="text-sm font-semibold text-[#F97316] underline decoration-orange-200 underline-offset-4 transition hover:text-[#EA580C] hover:decoration-orange-400"
          >
            View all restaurants
          </Link>
        </div>

        <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-[0_12px_32px_-24px_rgba(36,36,36,0.25)] sm:grid sm:grid-cols-2">
          <img
            src="/assets/images/auth-login-food.jpg"
            alt="A spread of fresh gourmet dishes ready to be delivered"
            className="h-56 w-full object-cover object-center sm:h-full"
            loading="lazy"
            decoding="async"
          />
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <h3 className="text-lg font-bold text-[#242424]">
              Discover your next favorite meal
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#6B625B]">
              Browse the restaurant catalog to see what&apos;s available in your
              area. Restaurant listings will appear here once the catalog is
              connected.
            </p>
            <Link
              to={RESTAURANTS_PATH}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-orange-200 px-4 py-2.5 text-sm font-semibold text-[#F97316] transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40"
            >
              Browse Restaurants
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CustomerDashboard;
