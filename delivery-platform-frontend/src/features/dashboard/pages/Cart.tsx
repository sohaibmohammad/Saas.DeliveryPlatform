import { useState } from "react";
import { Link } from "react-router-dom";

import { CartSummary } from "../../../components/cart/CartSummary";
import { EmptyState } from "../../../components/common/EmptyState";
import {
  ArrowRightIcon,
  CheckIcon,
  InfoIcon,
  MapPinIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  TrashIcon,
} from "../../../components/common/Icons";
import { Modal } from "../../../components/common/Modal";
import { useCart } from "../../../contexts/CartContext";
import { getRestaurantById } from "../../../mocks";
import { savedAddresses } from "../../../mocks/addresses";
import { CUSTOMER_RESTAURANTS, restaurantDetailsPath } from "../../../utils/customerPaths";
import { formatCompactJOD } from "../../../utils/format";

function Cart() {
  const {
    items,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const defaultAddress = savedAddresses.find((address) => address.isDefault) ?? savedAddresses[0];

  const handleConfirmCheckout = () => {
    clearCart();
    setOrderPlaced(true);
  };

  const handleCloseCheckout = () => {
    setCheckoutOpen(false);
    setOrderPlaced(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-500">
          Your basket
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          Shopping Cart
        </h1>
        <p className="mt-2 text-sm text-navy-600">
          Review your items and delivery details before checking out.
        </p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBagIcon className="h-6 w-6" />}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Browse our restaurants and find something delicious to satisfy your craving."
          action={
            <Link
              to={CUSTOMER_RESTAURANTS}
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Browse Restaurants <ArrowRightIcon />
            </Link>
          }
        />
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_-20px_rgba(17,28,51,0.2)] sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-navy-900">
                Cart Items <span className="text-navy-400">({itemCount})</span>
              </h2>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-bold text-navy-400 transition hover:text-brand-600"
              >
                Clear cart
              </button>
            </div>

            <ul className="divide-y divide-slate-100">
              {items.map((item) => {
                const restaurant = getRestaurantById(item.restaurantId);
                return (
                  <li key={item.productId} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-navy-900 sm:text-base">
                            {item.name}
                          </h3>
                          {restaurant ? (
                            <Link
                              to={restaurantDetailsPath(restaurant.id)}
                              className="mt-0.5 inline-block text-xs font-medium text-navy-400 transition hover:text-brand-600"
                            >
                              {restaurant.name}
                            </Link>
                          ) : null}
                          <p className="mt-1 text-xs text-navy-600">
                            {formatCompactJOD(item.unitPrice)} each
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-navy-400 transition hover:bg-brand-50 hover:text-brand-600"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.productId)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white text-navy-600 shadow-xs transition hover:text-brand-600"
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-sm font-bold text-navy-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.productId)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white text-navy-600 shadow-xs transition hover:text-brand-600"
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-extrabold text-navy-900">
                          {formatCompactJOD(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <div className="lg:sticky lg:top-24">
            <CartSummary
              itemCount={itemCount}
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              total={total}
              note="Delivery fees are shown per restaurant and calculated from the mock catalog. Checkout is a local demo with no backend request or payment."
            >
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/25"
              >
                Checkout · {formatCompactJOD(total)}
                <ArrowRightIcon />
              </button>
              <Link
                to={CUSTOMER_RESTAURANTS}
                className="mt-3 flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-bold text-navy-600 transition hover:border-brand-200 hover:text-brand-600"
              >
                Add more items
              </Link>
            </CartSummary>
          </div>
        </div>
      )}

      <Modal
        open={checkoutOpen}
        onClose={handleCloseCheckout}
        title={orderPlaced ? "Demo order confirmed" : "Checkout"}
        description={
          orderPlaced
            ? "Your cart has been cleared."
            : "Review your delivery details before confirming."
        }
      >
        {orderPlaced ? (
          <div className="text-center">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckIcon className="h-7 w-7" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-navy-900">
              Thanks for trying the demo checkout!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-600">
              This was a frontend-only confirmation. No order was submitted to
              a backend API and no payment was taken.
            </p>
            <button
              type="button"
              onClick={handleCloseCheckout}
              className="mt-6 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Continue browsing
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-navy-400">
                Delivery address
              </p>
              <p className="mt-2 inline-flex items-start gap-2 text-sm font-semibold text-navy-900">
                <MapPinIcon className="mt-0.5 shrink-0 text-brand-500" />
                {defaultAddress?.label} · {defaultAddress?.street}, {defaultAddress?.area}, {defaultAddress?.city}
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-navy-600">
                <span>Subtotal</span>
                <span className="font-semibold text-navy-900">{formatCompactJOD(subtotal)}</span>
              </div>
              <div className="flex justify-between text-navy-600">
                <span>Delivery fee</span>
                <span className="font-semibold text-navy-900">{formatCompactJOD(deliveryFee)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold text-navy-900">
                <span>Total</span>
                <span className="text-brand-600">{formatCompactJOD(total)}</span>
              </div>
            </div>

            <p className="inline-flex items-start gap-2 rounded-xl bg-brand-50 p-3 text-xs leading-relaxed text-brand-700">
              <InfoIcon className="mt-0.5 shrink-0" />
              Frontend demo only: confirming will clear your local cart without
              calling any backend service.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleConfirmCheckout}
                className="flex-1 rounded-xl bg-brand-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
              >
                Confirm Demo Order
              </button>
              <button
                type="button"
                onClick={handleCloseCheckout}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-navy-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Cart;
