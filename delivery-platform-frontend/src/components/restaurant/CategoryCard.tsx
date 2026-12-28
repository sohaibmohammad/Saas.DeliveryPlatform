import { Link } from "react-router-dom";

import { DASHBOARD_PATHS } from "../../utils/roleRouting";
import type { FoodCategory } from "../../types/customer";
import { ArrowRightIcon } from "../common/Icons";

interface CategoryCardProps {
  category: FoodCategory;
  count: number;
}

export function CategoryCard({ category, count }: CategoryCardProps) {
  return (
    <Link
      to={`${DASHBOARD_PATHS.Customer}/restaurants?category=${category.id}`}
      className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-[0_4px_16px_-12px_rgba(17,28,51,0.2)] transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_14px_28px_-16px_rgba(17,28,51,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
    >
      <span className="relative block h-20 w-20 overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-100 transition duration-300 group-hover:ring-brand-200 sm:h-24 sm:w-24">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </span>
      <h3 className="mt-3.5 text-sm font-bold text-navy-900 group-hover:text-brand-600">
        {category.name}
      </h3>
      <p className="mt-1 text-xs text-navy-400">
        {count} {count === 1 ? "restaurant" : "restaurants"}
      </p>
      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-brand-500 opacity-0 transition group-hover:opacity-100">
        Explore <ArrowRightIcon className="h-3 w-3" />
      </span>
    </Link>
  );
}
