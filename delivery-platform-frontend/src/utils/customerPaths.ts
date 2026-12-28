import { DASHBOARD_PATHS } from "./roleRouting";

export const CUSTOMER_HOME = DASHBOARD_PATHS.Customer;
export const CUSTOMER_RESTAURANTS = `${CUSTOMER_HOME}/restaurants`;
export const CUSTOMER_ORDERS = `${CUSTOMER_HOME}/orders`;
export const CUSTOMER_CART = `${CUSTOMER_HOME}/cart`;
export const CUSTOMER_PROFILE = `${CUSTOMER_HOME}/profile`;

export const restaurantDetailsPath = (id: string) =>
  `${CUSTOMER_RESTAURANTS}/${id}`;
