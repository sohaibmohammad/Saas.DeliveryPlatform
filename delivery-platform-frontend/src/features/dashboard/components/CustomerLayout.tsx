import { Outlet } from "react-router-dom";

import CustomerNavbar from "../components/CustomerNavbar";

const CURRENT_YEAR = new Date().getFullYear();

function CustomerLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F3]">
      <CustomerNavbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <Outlet />
      </main>
      <footer className="border-t border-orange-100 bg-white py-5">
        <p className="mx-auto max-w-7xl px-4 text-center text-xs text-[#6B625B] sm:px-6 lg:px-8">
          © {CURRENT_YEAR} DeliveryPlatform. Fresh food, delivered.
        </p>
      </footer>
    </div>
  );
}

export default CustomerLayout;
