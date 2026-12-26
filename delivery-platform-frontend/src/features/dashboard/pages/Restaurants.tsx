import { Link } from "react-router-dom";

import { DASHBOARD_PATHS } from "../../../utils/roleRouting";

const HOME_PATH = DASHBOARD_PATHS.Customer;

function Restaurants() {
  return (
    <div className="space-y-8">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-[#F97316] ring-1 ring-orange-100">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
          Explore
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
          Restaurants
        </h1>
        <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#6B625B]">
          Browse local restaurants and find something delicious for your next
          order.
        </p>
      </div>

      <section className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-[0_12px_32px_-24px_rgba(36,36,36,0.25)]">
        <img
          src="/assets/images/auth-register-food.jpg"
          alt="Freshly prepared food ready for delivery"
          className="h-52 w-full object-cover object-center sm:h-64"
          loading="lazy"
          decoding="async"
        />
        <div className="px-7 py-9 text-center sm:px-10 sm:py-12">
          <h2 className="text-lg font-bold text-[#242424]">
            Restaurant listings are on the way
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#6B625B]">
            This page is ready to display restaurants from the catalog once the
            backend integration is connected. No placeholder data is shown.
          </p>
          <Link
            to={HOME_PATH}
            className="mt-6 inline-flex items-center rounded-xl border border-orange-200 px-4 py-2.5 text-sm font-semibold text-[#F97316] transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/40"
          >
            Back to Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Restaurants;
