import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { RequireRole, RoleRedirect } from "./AuthRoutes";
import LoginPage from "../../features/auth/pages/LoginPage";
import RegisterPage from "../../features/auth/pages/RegisterPage";
import CustomerLayout from "../../features/dashboard/components/CustomerLayout";
import BusinessLayout from "../../features/dashboard/components/BusinessLayout";
import BusinessOverview from "../../features/dashboard/pages/BusinessOverview";
import BusinessPlaceholderPage from "../../features/dashboard/pages/BusinessPlaceholderPage";
import BusinessProfile from "../../features/dashboard/pages/BusinessProfile";
import Cart from "../../features/dashboard/pages/Cart";
import CustomerDashboard from "../../features/dashboard/pages/CustomerDashboard";
import MyOrders from "../../features/dashboard/pages/MyOrders";
import Profile from "../../features/dashboard/pages/Profile";
import RestaurantDetails from "../../features/dashboard/pages/RestaurantDetails";
import Restaurants from "../../features/dashboard/pages/Restaurants";
import {
  BranchesIcon,
  InventoryIcon,
  PackageIcon,
  ReceiptIcon,
  SettingsIcon,
  TagIcon,
} from "../../components/common/Icons";
import { DASHBOARD_PATHS, USER_ROLES } from "../../utils/roleRouting";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path={DASHBOARD_PATHS.Customer}
          element={
            <RequireRole role={USER_ROLES.Customer}>
              <CustomerLayout />
            </RequireRole>
          }
        >
          <Route index element={<CustomerDashboard />} />
          <Route path="restaurants" element={<Restaurants />} />
          <Route path="restaurants/:id" element={<RestaurantDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route
          path={DASHBOARD_PATHS.BusinessOwner}
          element={
            <RequireRole role={USER_ROLES.BusinessOwner}>
              <BusinessLayout />
            </RequireRole>
          }
        >
          <Route index element={<BusinessOverview />} />
          <Route path="profile" element={<BusinessProfile />} />
          <Route
            path="branches"
            element={
              <BusinessPlaceholderPage
                title="Branches"
                description="Manage restaurant locations, service areas, and branch availability."
                icon={BranchesIcon}
              />
            }
          />
          <Route
            path="categories"
            element={
              <BusinessPlaceholderPage
                title="Categories"
                description="Organize your menu into categories customers can browse."
                icon={TagIcon}
              />
            }
          />
          <Route
            path="products"
            element={
              <BusinessPlaceholderPage
                title="Products"
                description="Create and manage menu items, prices, and descriptions."
                icon={PackageIcon}
              />
            }
          />
          <Route
            path="inventory"
            element={
              <BusinessPlaceholderPage
                title="Inventory"
                description="Track stock quantities across your branches."
                icon={InventoryIcon}
              />
            }
          />
          <Route
            path="orders"
            element={
              <BusinessPlaceholderPage
                title="Orders"
                description="Review incoming orders and update fulfillment statuses."
                icon={ReceiptIcon}
              />
            }
          />
          <Route
            path="settings"
            element={
              <BusinessPlaceholderPage
                title="Settings"
                description="Configure your business preferences and operational settings."
                icon={SettingsIcon}
              />
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
