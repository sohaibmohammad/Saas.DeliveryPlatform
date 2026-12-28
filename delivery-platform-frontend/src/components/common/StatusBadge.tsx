import type { OrderStatus } from "../../types/customer";

const STATUS_STYLES: Record<
  OrderStatus,
  { label: string; className: string; dotClassName: string }
> = {
  Pending: {
    label: "Pending",
    className: "bg-amber-50 text-amber-700 ring-amber-200",
    dotClassName: "bg-amber-500",
  },
  Confirmed: {
    label: "Confirmed",
    className: "bg-sky-50 text-sky-700 ring-sky-200",
    dotClassName: "bg-sky-500",
  },
  Preparing: {
    label: "Preparing",
    className: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    dotClassName: "bg-indigo-500",
  },
  ReadyForPickup: {
    label: "Ready for Pickup",
    className: "bg-violet-50 text-violet-700 ring-violet-200",
    dotClassName: "bg-violet-500",
  },
  OutForDelivery: {
    label: "Out for Delivery",
    className: "bg-orange-50 text-orange-700 ring-orange-200",
    dotClassName: "bg-orange-500",
  },
  Delivered: {
    label: "Delivered",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    dotClassName: "bg-emerald-500",
  },
  Cancelled: {
    label: "Cancelled",
    className: "bg-rose-50 text-rose-700 ring-rose-200",
    dotClassName: "bg-rose-500",
  },
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${style.className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${style.dotClassName}`}
        aria-hidden="true"
      />
      {style.label}
    </span>
  );
}
