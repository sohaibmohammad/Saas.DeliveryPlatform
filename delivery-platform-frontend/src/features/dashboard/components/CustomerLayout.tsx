import { Outlet } from "react-router-dom";

import { BrandMark, MapPinIcon } from "../../../components/common/Icons";
import CustomerNavbar from "./CustomerNavbar";

const CURRENT_YEAR = new Date().getFullYear();

function CustomerLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <CustomerNavbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-navy-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <span className="font-bold text-navy-900">
              Delivery<span className="text-brand-500">Platform</span>
            </span>
          </div>
          <p>© {CURRENT_YEAR} DeliveryPlatform. Fresh food, delivered fast across Amman.</p>
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon className="h-3.5 w-3.5 text-brand-500" />
            Amman, Jordan
          </span>
        </div>
      </footer>
    </div>
  );
}

export default CustomerLayout;
