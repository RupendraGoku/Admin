// src/config/tenant.config.js

export const TENANT_CONFIG = {
  tenant_1: {
    /* -----------------------------
       MODULE VISIBILITY
    ------------------------------*/
    enabledModules: [
      "dashboard",
      "users",
      "roles",
      "products",
      "inventory",
      "pricing",
      "orders",
      "approvals",
      "audit",
    ],

    /* -----------------------------
       MODULE ORDER (IMPORTANT)
       ⚠ Every enabled module MUST
       appear here
    ------------------------------*/
    moduleOrder: [
      "dashboard",
      "users",
      "roles",
      "products",
      "inventory",
      "pricing",
      "orders",
      "approvals",
      "audit",
    ],

    /* -----------------------------
       UI-ONLY ROLE RENAMING
       (no backend impact)
    ------------------------------*/
    roleAliases: {
      SuperAdmin: "Platform Admin",
      SellerAdmin: "Store Manager",
      WholesalerAdmin: "Channel Partner",
    },

    /* -----------------------------
       TENANT-SPECIFIC FILTERS
    ------------------------------*/
    filters: {
      users: ["role", "status"],
      orders: ["status", "date"],
    },
  },

  /* --------------------------------
     DEFAULT / FALLBACK CONFIG
     (VERY IMPORTANT)
  ---------------------------------*/
  default: {
    enabledModules: [],
    moduleOrder: [],
    roleAliases: {},
    filters: {},
  },
};
