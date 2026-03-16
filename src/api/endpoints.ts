export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    VERIFY: "/auth/verify",
  },

  USERS: {
    GET_ONE: (id: string) => `/users/${id}`,
    CREATE: "/users",
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },

  CATEGORIES: {
    GET_ALL: "/categories",
    GET_ONE: (id: string) => `/categories/${id}`,
    CREATE: "/categories",
    UPDATE: (id: string) => `/categories/${id}`,
    DELETE: (id: string) => `/categories/${id}`,
  },

  PRODUCTS: {
    GET_ALL: "/products",
    GET_ONE: (id: string) => `/products/${id}`,
    CREATE: "/products",
    UPDATE: (id: string) => `/products/${id}`,
    DELETE: (id: string) => `/products/${id}`,
    UPLOAD_IMAGE: (id: string) => `/products/${id}/image`,
  },

  ORDERS: {
    GET_ALL: "/orders",
    GET_MY_ORDERS: "/orders/my-orders",
    GET_ONE: (id: string) => `/orders/${id}`,
    CREATE: "/orders",
    UPDATE_STATUS: (id: string) => `/orders/${id}/status`,
  },
};