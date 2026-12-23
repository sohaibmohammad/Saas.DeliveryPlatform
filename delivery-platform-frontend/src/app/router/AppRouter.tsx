import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { RequireAuth, RoleRedirect } from "./AuthRoutes";
import LoginPage from "../../features/auth/pages/LoginPage";
import RegisterPage from "../../features/auth/pages/RegisterPage";
import BusinessDashboard from "../../features/dashboard/pages/BusinessDashboard";
import CustomerDashboard from "../../features/dashboard/pages/CustomerDashboard";
import { DASHBOARD_PATHS } from "../../utils/roleRouting";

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
            <RequireAuth>
              <CustomerDashboard />
            </RequireAuth>
          }
        />
        <Route
          path={DASHBOARD_PATHS.BusinessOwner}
          element={
            <RequireAuth>
              <BusinessDashboard />
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
