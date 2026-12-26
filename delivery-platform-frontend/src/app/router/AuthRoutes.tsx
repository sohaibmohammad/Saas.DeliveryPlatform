import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";
import { getDashboardPath, type DashboardRole } from "../../utils/roleRouting";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export function RequireRole({
  role,
  children,
}: {
  role: DashboardRole;
  children: ReactNode;
}) {
  const { user } = useAuth();

  return (
    <RequireAuth>
      {user?.role === role ? (
        <>{children}</>
      ) : (
        <Navigate to={getDashboardPath(user?.role) ?? "/"} replace />
      )}
    </RequireAuth>
  );
}

export function RoleRedirect() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const dashboardPath = getDashboardPath(user.role);

  return <Navigate to={dashboardPath ?? "/login"} replace />;
}
