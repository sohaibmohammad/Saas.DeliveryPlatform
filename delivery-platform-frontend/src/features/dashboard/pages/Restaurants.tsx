import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { EmptyState } from "../../../components/common/EmptyState";
import { SearchIcon, SlidersIcon } from "../../../components/common/Icons";
import { SectionHeading } from "../../../components/common/SectionHeading";
import { RestaurantCard } from "../../../components/restaurant/RestaurantCard";
import { categories, restaurants } from "../../../mocks";

type SortOption = "recommended" | "rating" | "deliveryTime" | "deliveryFee" | "name";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Top rated" },
  { value: "deliveryTime", label: "Fastest delivery" },
  { value: "deliveryFee", label: "Lowest delivery fee" },
  { value: "name", label: "Name: A to Z" },
];

const CUISINE_OPTIONS = Array.from(
  new Set(
    restaurants.map((restaurant) => restaurant.cuisine.split("·")[0]?.trim() ?? restaurant.cuisine)
  )
);

function Restaurants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "all";
  const selectedCategory = categories.some((category) => category.id === categoryParam)
    ? categoryParam
    : "all";
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [openOnly, setOpenOnly] = useState(false);

  const handleCategoryChange = (categoryId: string) => {
    const next = new URLSearchParams(searchParams);
    if (categoryId === "all") {
      next.delete("category");
    } else {
      next.set("category", categoryId);
    }
    setSearchParams(next, { replace: true });
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCuisine("all");
    setOpenOnly(false);
    setSortBy("recommended");
    handleCategoryChange("all");
  };

  const filteredRestaurants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const result = restaurants.filter((restaurant) => {
      if (selectedCategory !== "all" && !restaurant.categoryIds.includes(selectedCategory)) {
        return false;
      }
      if (
        selectedCuisine !== "all" &&
        !restaurant.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase())
      ) {
        return false;
      }
      if (openOnly && !restaurant.isOpen) return false;
      if (!query) return true;
      return (
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.cuisine.toLowerCase().includes(query) ||
        restaurant.description.toLowerCase().includes(query) ||
        restaurant.address.toLowerCase().includes(query)
      );
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "deliveryTime":
          return a.deliveryTimeMin - b.deliveryTimeMin;
        case "deliveryFee":
          return a.deliveryFee - b.deliveryFee;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return Number(b.isPopular) - Number(a.isPopular) || b.rating - a.rating;
      }
    });
  }, [searchQuery, selectedCategory, selectedCuisine, sortBy, openOnly]);

  const hasFilters =
    searchQuery !== "" ||
    selectedCategory !== "all" ||
    selectedCuisine !== "all" ||
    sortBy !== "recommended" ||
    openOnly;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-500">
          Discover
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          Restaurants
        </h1>
        <p className="mt-2 text-sm text-navy-600">
          Explore {restaurants.length} local restaurants in Amman and find your next favorite meal.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_-20px_rgba(17,28,51,0.2)] sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_auto]">
          <label className="relative block">
            <span className="sr-only">Search restaurants</span>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search restaurants, cuisines, or dishes..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm font-medium text-navy-900 outline-none transition placeholder:text-navy-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
            />
          </label>

          <label className="relative block">
            <span className="sr-only">Sort restaurants</span>
            <SlidersIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm font-medium text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-navy-600 transition hover:border-brand-200">
            <input
              type="checkbox"
              checked={openOnly}
              onChange={(event) => setOpenOnly(event.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-brand-500"
            />
            Open now
          </label>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === "all"
                  ? "bg-brand-500 text-white shadow-sm shadow-brand-500/25"
                  : "bg-slate-100 text-navy-600 hover:bg-brand-50 hover:text-brand-600"
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  selectedCategory === category.id
                    ? "bg-brand-500 text-white shadow-sm shadow-brand-500/25"
                    : "bg-slate-100 text-navy-600 hover:bg-brand-50 hover:text-brand-600"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-wide text-navy-400">
              Cuisine:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCuisine("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedCuisine === "all"
                  ? "bg-navy-900 text-white"
                  : "border border-slate-200 text-navy-600 hover:border-navy-900"
              }`}
            >
              All
            </button>
            {CUISINE_OPTIONS.map((cuisine) => (
              <button
                key={cuisine}
                type="button"
                onClick={() => setSelectedCuisine(cuisine)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedCuisine === cuisine
                    ? "bg-navy-900 text-white"
                    : "border border-slate-200 text-navy-600 hover:border-navy-900"
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionHeading
          title={`${filteredRestaurants.length} ${filteredRestaurants.length === 1 ? "Restaurant" : "Restaurants"} Found`}
          description={
            selectedCategory !== "all"
              ? `Showing ${categories.find((c) => c.id === selectedCategory)?.name} places`
              : "Sorted and filtered to match your cravings"
          }
        />
        {hasFilters ? (
          <button
            type="button"
            onClick={handleReset}
            className="mb-6 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-navy-600 transition hover:border-brand-200 hover:text-brand-600"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {filteredRestaurants.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<SearchIcon className="h-6 w-6" />}
          title="No restaurants found"
          description="Try a different search term or clear your filters to see all available restaurants."
          action={
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Clear all filters
            </button>
          }
        />
      )}
    </div>
  );
}

export default Restaurants;
