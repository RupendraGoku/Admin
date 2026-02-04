// src/config/filters.config.js

export const USER_FILTERS = {
  SuperAdmin: [
    { key: "state", label: "State" },
    { key: "city", label: "City" },
    { key: "role", label: "Role" },
    { key: "active", label: "Status" },
  ],

  ManufacturerAdmin: [
    { key: "state", label: "State" },
    { key: "city", label: "City" },
  ],

  WholesalerAdmin: [
    { key: "city", label: "City" },
  ],

  SellerAdmin: [],
};

export const PRODUCT_FILTERS = {
  SuperAdmin: [
    { key: "type", label: "Type" },
    { key: "category", label: "Category" },
    { key: "active", label: "Status" },
  ],

  ManufacturerAdmin: [
    { key: "type", label: "Type" },
    { key: "category", label: "Category" },
  ],

  WholesalerAdmin: [],
  SellerAdmin: [],
};


export const FILTER_CONFIG = {
  users: {
    SuperAdmin: ["name", "email", "role", "status"],
    SellerAdmin: ["name", "status"],
  },

  orders: {
    SellerAdmin: ["status"],
    SuperAdmin: ["status", "date", "amount"],
  },
};
