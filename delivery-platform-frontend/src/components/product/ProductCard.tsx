import { useCart } from "../../contexts/CartContext";
import type { MenuProduct } from "../../types/customer";
import { formatCompactJOD } from "../../utils/format";
import {
  FlameIcon,
  LeafIcon,
  MinusIcon,
  PlusIcon,
  StarIcon,
} from "../common/Icons";

interface ProductCardProps {
  product: MenuProduct;
  restaurantId: string;
  isRestaurantOpen: boolean;
}

export function ProductCard({
  product,
  restaurantId,
  isRestaurantOpen,
}: ProductCardProps) {
  const { addItem, increaseQuantity, decreaseQuantity, getQuantity } = useCart();
  const quantity = getQuantity(product.id);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_16px_-12px_rgba(17,28,51,0.18)] transition duration-300 hover:border-brand-200 hover:shadow-[0_16px_30px_-18px_rgba(17,28,51,0.25)]">
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isPopular ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-brand-500 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
              <StarIcon className="h-3 w-3 fill-white text-white" />
              Popular
            </span>
          ) : null}
          {product.isVegetarian ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
              <LeafIcon className="h-3 w-3" />
              Veg
            </span>
          ) : null}
          {product.isSpicy ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-orange-600 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
              <FlameIcon className="h-3 w-3" />
              Spicy
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-bold leading-snug text-navy-900">
            {product.name}
          </h3>
          <span className="shrink-0 text-[15px] font-extrabold text-brand-600">
            {formatCompactJOD(product.price)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-xs leading-relaxed text-navy-600">
          {product.description}
        </p>
        {product.calories ? (
          <p className="mt-3 text-[11px] font-medium text-navy-400">
            {product.calories} kcal
          </p>
        ) : null}

        <div className="mt-4">
          {!isRestaurantOpen ? (
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-navy-400"
            >
              Restaurant is closed
            </button>
          ) : quantity === 0 ? (
            <button
              type="button"
              onClick={() => addItem(product, restaurantId)}
              className="group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
            >
              <PlusIcon className="h-4 w-4" />
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between rounded-xl border border-brand-200 bg-brand-50 px-2 py-1.5">
              <button
                type="button"
                onClick={() => decreaseQuantity(product.id)}
                aria-label={`Remove one ${product.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-600 shadow-xs transition hover:bg-brand-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="text-sm font-extrabold text-navy-900">
                {quantity} in cart
              </span>
              <button
                type="button"
                onClick={() => increaseQuantity(product.id)}
                aria-label={`Add one more ${product.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-600 shadow-xs transition hover:bg-brand-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
