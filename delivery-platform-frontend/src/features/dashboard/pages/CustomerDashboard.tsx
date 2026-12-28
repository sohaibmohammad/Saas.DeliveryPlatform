import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRightIcon,
  BikeIcon,
  ClockIcon,
  FlameIcon,
  GiftIcon,
  MapPinIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  TagIcon,
} from "../../../components/common/Icons";
import { SectionHeading } from "../../../components/common/SectionHeading";
import { CategoryCard } from "../../../components/restaurant/CategoryCard";
import { RestaurantCard } from "../../../components/restaurant/RestaurantCard";
import { useAuth } from "../../../contexts/AuthContext";
import { useCart } from "../../../contexts/CartContext";
import {
  categories,
  getProductById,
  mockOrders,
  products,
  restaurants,
} from "../../../mocks";
import {
  CUSTOMER_CART,
  CUSTOMER_ORDERS,
  CUSTOMER_RESTAURANTS as RESTAURANTS_PATH,
} from "../../../utils/customerPaths";
import { formatCompactJOD, getDisplayName } from "../../../utils/format";

const HERO_IMAGE = "/assets/images/food/hero-feast.jpg";
const DESSERT_BANNER = "/assets/images/food/dessert-4.jpg";

function RecentlyOrderedRow() {
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const recentItems = mockOrders
    .filter((order) => order.status === "Delivered" || order.status === "OutForDelivery")
    .slice(0, 2)
    .flatMap((order) =>
      order.items.slice(0, 2).map((item) => ({
        orderId: order.id,
        restaurantId: order.restaurantId,
        restaurantName: order.restaurantName,
        item,
      }))
    )
    .slice(0, 4);

  const handleReorder = (
    productId: string,
    restaurantId: string,
    name: string,
    image: string,
    unitPrice: number
  ) => {
    const product = getProductById(productId);
    if (product) {
      addItem(product, restaurantId);
    } else {
      addItem(
        {
          id: productId,
          restaurantId,
          categoryId: "pizza",
          name,
          description: "",
          price: unitPrice,
          image,
        },
        restaurantId
      );
    }
    setAddedId(productId);
    window.setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {recentItems.map(({ orderId, restaurantId, restaurantName, item }) => (
        <div
          key={`${orderId}-${item.productId}`}
          className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_4px_16px_-12px_rgba(17,28,51,0.18)]"
        >
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="h-16 w-16 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-navy-900">{item.name}</p>
            <p className="truncate text-xs text-navy-400">{restaurantName}</p>
            <p className="mt-1 text-sm font-extrabold text-brand-600">
              {formatCompactJOD(item.unitPrice)}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              handleReorder(
                item.productId,
                restaurantId,
                item.name,
                item.image,
                item.unitPrice
              )
            }
            aria-label={`Reorder ${item.name}`}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
              addedId === item.productId
                ? "bg-emerald-600 text-white"
                : "bg-brand-50 text-brand-600 hover:bg-brand-500 hover:text-white"
            }`}
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

function CustomerDashboard() {
  const { user } = useAuth();
  const displayName = getDisplayName(user?.email);
  const popularRestaurants = restaurants.filter((restaurant) => restaurant.isPopular);
  const recommendedRestaurants = restaurants.filter((restaurant) => restaurant.isRecommended);
  const offerRestaurants = restaurants.filter((restaurant) => restaurant.offer).slice(0, 3);
  const categoryCounts = categories.map((category) => ({
    category,
    count: restaurants.filter((restaurant) =>
      restaurant.categoryIds.includes(category.id)
    ).length,
  }));

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-navy-900 text-white shadow-[0_24px_50px_-30px_rgba(11,19,36,0.7)]">
        <div className="grid items-center lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 px-7 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              Amman&apos;s favorite food delivery
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              Welcome back, {displayName}.
              <span className="mt-1 block text-brand-400">What are you craving today?</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Discover top-rated local restaurants, explore hundreds of dishes,
              and get your favorites delivered hot to your door in minutes.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={RESTAURANTS_PATH}
                className="group inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
              >
                Browse Restaurants
                <ArrowRightIcon />
              </Link>
              <Link
                to={CUSTOMER_ORDERS}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
              >
                My Orders
              </Link>
            </div>

            <div className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-xl font-extrabold text-white">{restaurants.length}+</p>
                <p className="text-xs text-slate-400">Restaurants</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-white">{products.length}+</p>
                <p className="text-xs text-slate-400">Menu items</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-white">25 min</p>
                <p className="text-xs text-slate-400">Avg. delivery</p>
              </div>
            </div>
          </div>

          <div className="relative h-64 sm:h-80 lg:h-full lg:min-h-[430px]">
            <img
              src={HERO_IMAGE}
              alt="A delicious spread of freshly prepared food"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/25 to-transparent lg:bg-gradient-to-r lg:from-navy-900 lg:via-navy-900/20 lg:to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2.5 sm:bottom-7 sm:left-7">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-3.5 py-2 text-xs font-bold text-navy-900 shadow-lg backdrop-blur-sm">
                <StarIcon className="h-4 w-4" />
                4.8 average rating
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-3.5 py-2 text-xs font-bold text-navy-900 shadow-lg backdrop-blur-sm">
                <BikeIcon className="h-4 w-4 text-brand-500" />
                Free delivery deals
              </span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="categories-heading">
        <SectionHeading
          id="categories-heading"
          eyebrow="Explore by craving"
          title="Browse Categories"
          description="Pick a craving and find the best spots serving it near you."
          action={
            <Link
              to={RESTAURANTS_PATH}
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              View all <ArrowRightIcon />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-7">
          {categoryCounts.map(({ category, count }) => (
            <CategoryCard key={category.id} category={category} count={count} />
          ))}
        </div>
      </section>

      <section aria-labelledby="offers-heading">
        <SectionHeading
          id="offers-heading"
          eyebrow="Limited time"
          title="Special Offers"
          description="Great meals at even better prices from restaurants near you."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-brand-500 p-6 text-white shadow-[0_16px_36px_-22px_rgba(226,55,68,0.8)]">
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
            <GiftIcon className="h-7 w-7" />
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-widest text-white/75">
                First order deal
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold">20% off your first meal</h3>
              <p className="mt-2 text-sm text-white/85">
                Use code <span className="rounded-md bg-white/20 px-2 py-0.5 font-bold">WELCOME20</span> at checkout.
              </p>
            </div>
            <Link
              to={RESTAURANTS_PATH}
              className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-brand-600 transition hover:bg-brand-50"
            >
              Claim offer <ArrowRightIcon />
            </Link>
          </div>

          {offerRestaurants.map((restaurant) => (
            <Link
              key={restaurant.id}
              to={`${RESTAURANTS_PATH}/${restaurant.id}`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_4px_18px_-12px_rgba(17,28,51,0.18)] transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg"
            >
              <img
                src={restaurant.image}
                alt={restaurant.name}
                loading="lazy"
                decoding="async"
                className="h-24 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-600">
                  <TagIcon className="h-3 w-3" />
                  {restaurant.offer}
                </span>
                <h3 className="mt-2 truncate text-base font-bold text-navy-900 group-hover:text-brand-600">
                  {restaurant.name}
                </h3>
                <p className="mt-0.5 truncate text-xs text-navy-400">{restaurant.cuisine}</p>
                <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-navy-600">
                  <ClockIcon className="h-3.5 w-3.5 text-brand-500" />
                  {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="popular-heading">
        <SectionHeading
          id="popular-heading"
          eyebrow="Most loved"
          title="Popular Restaurants"
          description="Top-rated favorites ordered by customers in your area."
          action={
            <Link
              to={RESTAURANTS_PATH}
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              See all restaurants <ArrowRightIcon />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {popularRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      <section aria-labelledby="recent-heading">
        <SectionHeading
          id="recent-heading"
          eyebrow="Order again"
          title="Recently Ordered"
          description="Your go-to favorites, ready to add to the cart in one tap."
          action={
            <Link
              to={CUSTOMER_ORDERS}
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
            >
              View order history <ArrowRightIcon />
            </Link>
          }
        />
        <RecentlyOrderedRow />
      </section>

      <section className="relative overflow-hidden rounded-3xl bg-navy-900">
        <div className="grid items-center md:grid-cols-2">
          <div className="p-8 sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/20 px-3 py-1 text-xs font-bold text-brand-200">
              <FlameIcon className="h-3.5 w-3.5" />
              Sweet tooth special
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Desserts & treats delivered fresh
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              From warm Nutella waffles to Belgian chocolate cake, satisfy your
              cravings with the best bakeries in Amman.
            </p>
            <Link
              to={`${RESTAURANTS_PATH}?category=desserts`}
              className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Explore Desserts <ArrowRightIcon />
            </Link>
          </div>
          <div className="h-56 md:h-full md:min-h-[300px]">
            <img
              src={DESSERT_BANNER}
              alt="Chocolate cake and sweet desserts"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="recommended-heading">
        <SectionHeading
          id="recommended-heading"
          eyebrow="Handpicked for you"
          title="Recommended Restaurants"
          description="Great food, reliable delivery, and happy reviews."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {recommendedRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
            <MapPinIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-navy-900">Delivering to Al-Abdali, Amman</p>
            <p className="text-xs text-navy-400">Change your delivery address in your profile</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to={CUSTOMER_CART}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-navy-600 transition hover:border-brand-200 hover:text-brand-600"
          >
            <SearchIcon className="h-4 w-4" />
            View Cart
          </Link>
          <Link
            to={RESTAURANTS_PATH}
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-600"
          >
            Find Food <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default CustomerDashboard;
