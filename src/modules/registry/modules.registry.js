export const MODULE_REGISTRY = {
  dashboard: {
    id: "dashboard",
    label: "Dashboard",
    route: "/admin",
    permission: null,
    dependencies: [],
    defaultEnabled: true,
  },

  users: {
    id: "users",
    label: "Users",
    route: "/admin/users",
    permission: "user.read",
    dependencies: [],
    defaultEnabled: true,
  },

  roles: {
    id: "roles",
    label: "Roles & Access",
    route: "/admin/roles",
    permission: "role.read",
    dependencies: ["users"],
    defaultEnabled: true,
  },

  products: {
    id: "products",
    label: "Products",
    route: "/admin/products",
    permission: "product.read",
    dependencies: [],
    defaultEnabled: true,
  },

  inventory: {
    id: "inventory",
    label: "Inventory",
    route: "/admin/inventory",
    permission: "inventory.read",
    dependencies: ["products"],
    defaultEnabled: true,
  },

  orders: {
    id: "orders",
    label: "Orders",
    route: "/admin/orders",
    permission: "order.read",
    dependencies: ["products"],
    defaultEnabled: true,
  },

  audit: {
    id: "audit",
    label: "Audit Logs",
    route: "/admin/audit",
    permission: "audit.read",
    dependencies: [],
    defaultEnabled: true,
  },
};
