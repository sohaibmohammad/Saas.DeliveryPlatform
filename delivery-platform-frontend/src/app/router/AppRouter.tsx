import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { RequireAuth, RequireRole, RoleRedirect } from "./AuthRoutes";
import LoginPage from "../../features/auth/pages/LoginPage";
import RegisterPage from "../../features/auth/pages/RegisterPage";
import CustomerLayout from "../../features/dashboard/components/CustomerLayout";
import BusinessDashboard from "../../features/dashboard/pages/BusinessDashboard";
import BusinessProfile from "../../features/dashboard/pages/BusinessProfile";
import Cart from "../../features/dashboard/pages/Cart";
import CustomerDashboard from "../../features/dashboard/pages/CustomerDashboard";
import MyOrders from "../../features/dashboard/pages/MyOrders";
import Profile from "../../features/dashboard/pages/Profile";
import RestaurantDetails from "../../features/dashboard/pages/RestaurantDetails";
import Restaurants from "../../features/dashboard/pages/Restaurants";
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
            <RequireAuth>
              <BusinessDashboard />
            </RequireAuth>
          }
        />
        <Route
          path={`${DASHBOARD_PATHS.BusinessOwner}/profile`}
          element={
            <RequireRole role={USER_ROLES.BusinessOwner}>
              <BusinessProfile />
            </RequireRole>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
