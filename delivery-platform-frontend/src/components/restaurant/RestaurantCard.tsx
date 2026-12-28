import { useState } from "react";
import { Link } from "react-router-dom";

import { DASHBOARD_PATHS } from "../../utils/roleRouting";
import type { Restaurant } from "../../types/customer";
import { formatCompactJOD, formatJOD } from "../../utils/format";
import {
  ArrowRightIcon,
  BikeIcon,
  ClockIcon,
  HeartIcon,
  StarIcon,
  TagIcon,
} from "../common/Icons";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const detailsPath = `${DASHBOARD_PATHS.Customer}/restaurants/${restaurant.id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_18px_-10px_rgba(17,28,51,0.18)] transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_18px_36px_-18px_rgba(17,28,51,0.25)]">
      <div className="relative h-44 overflow-hidden bg-slate-100 sm:h-48">
        <Link to={detailsPath} className="block h-full w-full" aria-label={`View ${restaurant.name}`}>
          <img
            src={restaurant.image}
            alt={`${restaurant.name} food`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent" />

        {restaurant.offer ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
            <TagIcon className="h-3.5 w-3.5" />
            {restaurant.offer}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => setIsFavorite((current) => !current)}
          aria-label={isFavorite ? `Remove ${restaurant.name} from favorites` : `Save ${restaurant.name} to favorites`}
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-navy-600 shadow-sm transition hover:text-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <HeartIcon className={isFavorite ? "h-4 w-4 fill-brand-500 text-brand-500" : "h-4 w-4"} />
        </button>

        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold backdrop-blur-sm ${
              restaurant.isOpen
                ? "bg-white/95 text-emerald-700"
                : "bg-navy-950/80 text-white"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                restaurant.isOpen ? "bg-emerald-500" : "bg-slate-400"
              }`}
              aria-hidden="true"
            />
            {restaurant.isOpen ? "Open now" : "Closed"}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={detailsPath}
              className="block truncate text-base font-bold text-navy-900 transition hover:text-brand-500"
            >
              {restaurant.name}
            </Link>
            <p className="mt-0.5 truncate text-xs font-medium text-navy-400">
              {restaurant.cuisine}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
            <StarIcon className="h-3.5 w-3.5" />
            {restaurant.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-navy-600">
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="h-3.5 w-3.5 text-brand-500" />
            {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BikeIcon className="h-3.5 w-3.5 text-brand-500" />
            {formatCompactJOD(restaurant.deliveryFee)} delivery
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs text-navy-400">
            {restaurant.reviewCount.toLocaleString()} ratings · {restaurant.priceLevel}
          </span>
          <Link
            to={detailsPath}
            className="group/btn inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-600 transition hover:bg-brand-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            View Restaurant
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function RestaurantMeta({ restaurant }: RestaurantCardProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-navy-600">
      <span className="inline-flex items-center gap-1.5">
        <StarIcon />
        {restaurant.rating.toFixed(1)} ({restaurant.reviewCount})
      </span>
      <span className="inline-flex items-center gap-1.5">
        <ClockIcon />
        {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
      </span>
      <span>{formatJOD(restaurant.deliveryFee)} delivery</span>
    </div>
  );
}
