import type { ReactNode } from "react";

import { formatCompactJOD } from "../../utils/format";
import { BikeIcon, InfoIcon } from "../common/Icons";

interface CartSummaryProps {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  children?: ReactNode;
  note?: string;
}

export function CartSummary({
  itemCount,
  subtotal,
  deliveryFee,
  total,
  children,
  note,
}: CartSummaryProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_-18px_rgba(17,28,51,0.22)]">
      <h2 className="text-lg font-bold text-navy-900">Order Summary</h2>
      <p className="mt-1 text-xs text-navy-400">
        {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
      </p>

      <dl className="mt-6 space-y-4 border-b border-slate-100 pb-5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-navy-600">Subtotal</dt>
          <dd className="font-semibold text-navy-900">
            {formatCompactJOD(subtotal)}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="inline-flex items-center gap-2 text-navy-600">
            <BikeIcon className="h-4 w-4 text-brand-500" />
            Delivery fee
          </dt>
          <dd className="font-semibold text-navy-900">
            {deliveryFee > 0 ? formatCompactJOD(deliveryFee) : "—"}
          </dd>
        </div>
      </dl>

      <div className="flex items-center justify-between pt-5">
        <span className="text-base font-bold text-navy-900">Total</span>
        <span className="text-xl font-extrabold text-brand-600">
          {formatCompactJOD(total)}
        </span>
      </div>

      {note ? (
        <p className="mt-4 inline-flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-navy-600">
          <InfoIcon className="mt-0.5 shrink-0 text-navy-400" />
          {note}
        </p>
      ) : null}

      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
