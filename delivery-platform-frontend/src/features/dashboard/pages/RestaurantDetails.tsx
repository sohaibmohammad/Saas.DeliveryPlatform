import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState } from "../../../components/common/EmptyState";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BikeIcon,
  ClockIcon,
  MapPinIcon,
  SearchIcon,
  ShoppingBagIcon,
  StarIcon,
  TagIcon,
} from "../../../components/common/Icons";
import { ProductCard } from "../../../components/product/ProductCard";
import { useCart } from "../../../contexts/CartContext";
import { getCategoryById, getProductsByRestaurant, getRestaurantById } from "../../../mocks";
import { CUSTOMER_CART, CUSTOMER_RESTAURANTS } from "../../../utils/customerPaths";
import { formatCompactJOD } from "../../../utils/format";

function RestaurantDetails() {
  const { id } = useParams<{ id: string }>();
  const restaurant = id ? getRestaurantById(id) : undefined;
  const { itemCount, total } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [menuQuery, setMenuQuery] = useState("");

  const menuItems = useMemo(() => {
    if (!restaurant) return [];
    return getProductsByRestaurant(restaurant.id).filter((product) => {
      if (selectedCategory !== "all" && product.categoryId !== selectedCategory) {
        return false;
      }
      const query = menuQuery.trim().toLowerCase();
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    });
  }, [restaurant, selectedCategory, menuQuery]);

  if (!restaurant) {
    return (
      <EmptyState
        icon={<SearchIcon className="h-6 w-6" />}
        title="Restaurant not found"
        description="This restaurant is not in the current catalog. Browse all available restaurants instead."
        action={
          <Link
            to={CUSTOMER_RESTAURANTS}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
          >
            <ArrowLeftIcon />
            Back to Restaurants
          </Link>
        }
      />
    );
  }

  const tabs = [
    { id: "all", name: "All Menu" },
    ...restaurant.categoryIds
      .map((categoryId) => getCategoryById(categoryId))
      .filter((category): category is NonNullable<typeof category> => Boolean(category))
      .map((category) => ({ id: category.id, name: category.name })),
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="relative overflow-hidden rounded-3xl bg-navy-900">
        <img
          src={restaurant.image}
          alt={`${restaurant.name} cover`}
          className="h-56 w-full object-cover sm:h-72 lg:h-80"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-navy-950/20" />
        <Link
          to={CUSTOMER_RESTAURANTS}
          className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-xl bg-white/95 px-3.5 py-2 text-xs font-bold text-navy-900 shadow-sm transition hover:bg-white"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          All Restaurants
        </Link>
        {restaurant.offer ? (
          <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-3.5 py-2 text-xs font-bold text-white shadow-md">
            <TagIcon className="h-3.5 w-3.5" />
            {restaurant.offer}
          </span>
        ) : null}
      </div>

      <section className="-mt-24 relative mx-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_45px_-24px_rgba(17,28,51,0.35)] sm:mx-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <img
            src={restaurant.logo}
            alt={`${restaurant.name} logo`}
            className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-4 ring-white shadow-md sm:h-24 sm:w-24"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                {restaurant.name}
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  restaurant.isOpen
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    restaurant.isOpen ? "bg-emerald-500" : "bg-rose-500"
                  }`}
                />
                {restaurant.isOpen ? "Open now" : "Closed"}
              </span>
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy-600">
              {restaurant.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-navy-600">
              <span className="inline-flex items-center gap-1.5 text-amber-700">
                <StarIcon className="h-4 w-4" />
                {restaurant.rating.toFixed(1)}
                <span className="font-medium text-navy-400">
                  ({restaurant.reviewCount.toLocaleString()} ratings)
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="h-4 w-4 text-brand-500" />
                {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BikeIcon className="h-4 w-4 text-brand-500" />
                {formatCompactJOD(restaurant.deliveryFee)} delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-4 w-4 text-brand-500" />
                {restaurant.address}
              </span>
            </div>
          </div>
          <div className="shrink-0 rounded-xl bg-slate-50 px-4 py-3 text-xs text-navy-600 sm:text-right">
            <p className="font-bold text-navy-900">Opening Hours</p>
            <p className="mt-1">{restaurant.openingHours}</p>
            <p className="mt-1 font-medium text-navy-400">{restaurant.priceLevel}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="menu-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-500">
              Freshly prepared
            </p>
            <h2 id="menu-heading" className="mt-2 text-2xl font-extrabold text-navy-900">
              Menu
            </h2>
            <p className="mt-1 text-sm text-navy-600">
              {menuItems.length} {menuItems.length === 1 ? "item" : "items"} available to order
            </p>
          </div>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search menu</span>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
            <input
              type="search"
              value={menuQuery}
              onChange={(event) => setMenuQuery(event.target.value)}
              placeholder="Search this menu..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-900 outline-none transition placeholder:text-navy-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === tab.id
                  ? "bg-brand-500 text-white shadow-sm shadow-brand-500/25"
                  : "bg-white text-navy-600 ring-1 ring-slate-200 hover:text-brand-600 hover:ring-brand-200"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {menuItems.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {menuItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                restaurantId={restaurant.id}
                isRestaurantOpen={restaurant.isOpen}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <EmptyState
              icon={<SearchIcon className="h-6 w-6" />}
              title="No menu items match"
              description="Try searching for something else or switch to another food category."
            />
          </div>
        )}
      </section>

      {itemCount > 0 ? (
        <div className="fixed bottom-5 right-5 z-30 sm:bottom-7 sm:right-7">
          <Link
            to={CUSTOMER_CART}
            className="group inline-flex items-center gap-3 rounded-2xl bg-brand-500 px-5 py-3.5 text-sm font-bold text-white shadow-[0_18px_36px_-14px_rgba(226,55,68,0.8)] transition hover:bg-brand-600"
          >
            <ShoppingBagIcon className="h-5 w-5" />
            <span>
              {itemCount} {itemCount === 1 ? "item" : "items"} · {formatCompactJOD(total)}
            </span>
            <ArrowRightIcon />
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export default RestaurantDetails;
