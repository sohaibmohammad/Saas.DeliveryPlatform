export const USER_ROLES = {
  Customer: "Customer",
  BusinessOwner: "BusinessOwner",
} as const;

export type DashboardRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const DASHBOARD_PATHS: Record<DashboardRole, string> = {
  [USER_ROLES.Customer]: "/dashboard/customer",
  [USER_ROLES.BusinessOwner]: "/dashboard/business",
};

export function getDashboardPath(role: string | undefined): string | null {
  if (role === USER_ROLES.Customer || role === USER_ROLES.BusinessOwner) {
    return DASHBOARD_PATHS[role];
  }

  return null;
}
