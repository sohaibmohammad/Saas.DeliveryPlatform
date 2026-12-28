import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { EmptyState } from "../../../components/common/EmptyState";
import {
  ArrowRightIcon,
  BikeIcon,
  CheckIcon,
  MapPinIcon,
  ReceiptIcon,
  WalletIcon,
} from "../../../components/common/Icons";
import { Modal } from "../../../components/common/Modal";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { useCart } from "../../../contexts/CartContext";
import { getProductById, mockOrders } from "../../../mocks";
import { CUSTOMER_RESTAURANTS } from "../../../utils/customerPaths";
import { formatCompactJOD } from "../../../utils/format";
import type { MockOrder, OrderStatus } from "../../../types/customer";

const STATUS_FILTERS: ("All" | OrderStatus)[] = [
  "All",
  "Pending",
  "Confirmed",
  "Preparing",
  "ReadyForPickup",
  "OutForDelivery",
  "Delivered",
  "Cancelled",
];

const STATUS_STEPS: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Preparing",
  "OutForDelivery",
  "Delivered",
];

const STATUS_STEP_LABELS: Record<OrderStatus, string> = {
  Pending: "Order placed",
  Confirmed: "Restaurant confirmed",
  Preparing: "Preparing your food",
  ReadyForPickup: "Ready for pickup",
  OutForDelivery: "Out for delivery",
  Delivered: "Delivered",
  Cancelled: "Order cancelled",
};

function OrderTimeline({ status }: { status: OrderStatus }) {
  if (status === "Cancelled") {
    return (
      <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
        This order was cancelled and no charge was made.
      </div>
    );
  }

  const activeIndex = STATUS_STEPS.indexOf(status);

  return (
    <ol className="space-y-3">
      {STATUS_STEPS.map((step, index) => {
        const completed = index <= activeIndex;
        const isCurrent = index === activeIndex;
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                completed
                  ? isCurrent
                    ? "bg-brand-500 text-white ring-4 ring-brand-100"
                    : "bg-emerald-600 text-white"
                  : "bg-slate-100 text-navy-400"
              }`}
            >
              {completed ? <CheckIcon className="h-3.5 w-3.5" /> : index + 1}
            </span>
            <span
              className={`text-sm font-semibold ${
                completed ? "text-navy-900" : "text-navy-400"
              }`}
            >
              {STATUS_STEP_LABELS[step]}
            </span>
            {isCurrent ? (
              <span className="ml-auto rounded-full bg-brand-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-600">
                Current
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

function MyOrders() {
  const [statusFilter, setStatusFilter] = useState<"All" | OrderStatus>("All");
  const [selectedOrder, setSelectedOrder] = useState<MockOrder | null>(null);
  const { addItem } = useCart();

  const filteredOrders = useMemo(
    () =>
      statusFilter === "All"
        ? mockOrders
        : mockOrders.filter((order) => order.status === statusFilter),
    [statusFilter]
  );

  const counts = useMemo(() => {
    const result: Record<string, number> = { All: mockOrders.length };
    for (const order of mockOrders) {
      result[order.status] = (result[order.status] ?? 0) + 1;
    }
    return result;
  }, []);

  const handleReorder = (order: MockOrder) => {
    order.items.forEach((item) => {
      const product = getProductById(item.productId);
      if (product) {
        for (let index = 0; index < item.quantity; index += 1) {
          addItem(product, order.restaurantId);
        }
      }
    });
    setSelectedOrder(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-500">
          Order history
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
          My Orders
        </h1>
        <p className="mt-2 text-sm text-navy-600">
          Track your active deliveries and revisit your favorite past orders.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
              statusFilter === status
                ? "bg-brand-500 text-white shadow-sm shadow-brand-500/25"
                : "border border-slate-200 bg-white text-navy-600 hover:border-brand-200 hover:text-brand-600"
            }`}
          >
            {status === "All"
              ? "All Orders"
              : status.replace(/([a-z])([A-Z])/g, "$1 $2")}{" "}
            <span className={statusFilter === status ? "text-white/80" : "text-navy-400"}>
              ({counts[status] ?? 0})
            </span>
          </button>
        ))}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_6px_22px_-16px_rgba(17,28,51,0.2)] transition hover:border-brand-200 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    src={order.restaurantImage}
                    alt={order.restaurantName}
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-base font-bold text-navy-900">
                        {order.restaurantName}
                      </h2>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="mt-1 text-xs font-medium text-navy-400">
                      {order.orderNumber} · {order.date}
                    </p>
                    <p className="mt-1.5 text-xs text-navy-600">
                      {order.items
                        .map((item) => `${item.quantity}× ${item.name}`)
                        .join(", ")}
                    </p>
                  </div>
                </div>
                <div className="flex w-full items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:w-auto sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                  <div className="sm:text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-navy-400">
                      Total
                    </p>
                    <p className="text-lg font-extrabold text-navy-900">
                      {formatCompactJOD(order.total)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="group inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-4 py-2.5 text-xs font-bold text-brand-600 transition hover:bg-brand-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
                  >
                    Order Details <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<ReceiptIcon className="h-6 w-6" />}
          title="No orders with this status"
          description="Try selecting a different status or explore restaurants to place your first order."
          action={
            <Link
              to={CUSTOMER_RESTAURANTS}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Browse Restaurants <ArrowRightIcon />
            </Link>
          }
        />
      )}

      <Modal
        open={selectedOrder !== null}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Order ${selectedOrder.orderNumber}` : "Order Details"}
        description={selectedOrder ? `${selectedOrder.restaurantName} · ${selectedOrder.date}` : undefined}
        maxWidthClass="max-w-xl"
      >
        {selectedOrder ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-sm font-semibold text-navy-900">Status</span>
              <StatusBadge status={selectedOrder.status} />
            </div>

            <OrderTimeline status={selectedOrder.status} />

            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-navy-400">
                Items
              </h3>
              <ul className="space-y-3">
                {selectedOrder.items.map((item) => (
                  <li key={item.productId} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-navy-900">{item.name}</p>
                      <p className="text-xs text-navy-400">
                        {item.quantity} × {formatCompactJOD(item.unitPrice)}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-navy-900">
                      {formatCompactJOD(item.quantity * item.unitPrice)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 p-4 text-xs text-navy-600">
              <p className="inline-flex items-start gap-2">
                <MapPinIcon className="mt-0.5 shrink-0 text-brand-500" />
                {selectedOrder.deliveryAddress}
              </p>
              <p className="inline-flex items-center gap-2">
                <WalletIcon className="text-brand-500" />
                {selectedOrder.paymentMethod}
              </p>
              <p className="inline-flex items-center gap-2">
                <BikeIcon className="text-brand-500" />
                Delivery fee: {formatCompactJOD(selectedOrder.deliveryFee)}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-base font-bold text-navy-900">Total paid</span>
              <span className="text-xl font-extrabold text-brand-600">
                {formatCompactJOD(selectedOrder.total)}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleReorder(selectedOrder)}
                className="flex-1 rounded-xl bg-brand-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
              >
                Reorder items
              </button>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-navy-600 transition hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

export default MyOrders;
