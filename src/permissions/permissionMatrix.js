export const PERMISSION_MATRIX = {
  SuperAdmin: ["*"],

  ManufacturerAdmin: [
    // User Management
    "user.read", "user.create", "user.update", "user.activate", "user.assign_role",
    "role.read",
    
    // Product Management (Full)
    "product.read", "product.create", "product.update", "product.categories",
    "product.raw_materials", "product.finished_goods", "product.bulk_import",
    
    // Manufacturing (Full Control)
    "manufacturing.read", "manufacturing.create", "manufacturing.update", "manufacturing.control", "manufacturing.reports",
    
    // Inventory (Factory Level)
    "inventory.read", "inventory.update", "inventory.factory_level", "inventory.warehouse",
    
    // Pricing (Base Pricing)
    "pricing.read", "pricing.create", "pricing.base_price", "pricing.bulk_pricing",
    
    // Orders & Distribution
    "order.read", "order.approve", "order.bulk_orders",
    "distribution.read", "distribution.manage",
    
    // Financial
    "finance.read", "finance.approve_large", "finance.reports",
    
    // Analytics & Reports
    "analytics.read", "analytics.export", "analytics.custom",
    
    // Audit
    "audit.read", "audit.export",
    
    // Workflow
    "workflow.read", "workflow.approve", "workflow.two_step"
  ],

  WholesalerAdmin: [
    // User Management (Limited)
    "user.read", "user.create", "user.update",
    "role.read",
    
    // Product Management (Read + Categories)
    "product.read", "product.categories",
    
    // Manufacturing (Read Only)
    "manufacturing.readonly",
    
    // Inventory (Bulk Management)
    "inventory.read", "inventory.update", "inventory.bulk_operations",
    
    // Pricing (Resale)
    "pricing.read", "pricing.resale_price", "pricing.discount",
    
    // Orders
    "order.read", "order.create", "order.bulk_orders",
    
    // Customer Management (Limited)
    "customer.read", "customer.data_limited",
    
    // Distribution
    "distribution.read", "distribution.territories", "distribution.logistics",
    
    // Analytics
    "analytics.read", "analytics.sales",
    
    // Audit
    "audit.read"
  ],

  SellerAdmin: [
    // User Management (Very Limited)
    "user.read",
    
    // Product Management (Read Only)
    "product.read",
    
    // Inventory (Local)
    "inventory.read", "inventory.update",
    
    // Pricing (Limited Discount)
    "pricing.read", "pricing.discount_limits",
    
    // Orders
    "order.read", "order.create", "order.update", "order.status_change",
    
    // Customer Management (Full)
    "customer.read", "customer.create", "customer.update", "customer.categories", "customer.tags",
    
    // Distribution (Delivery Partners)
    "distribution.partners",
    
    // Analytics (Sales Only)
    "analytics.sales",
    
    // Audit
    "audit.read"
  ],

  CustomerAdmin: [
    // Customer Management (Full)
    "customer.read", "customer.create", "customer.update", "customer.delete",
    "customer.activate", "customer.reset_password", "customer.categories", "customer.tags",
    
    // Orders (Customer Orders)
    "order.read", "order.create", "order.status_change", "order.cancel", "order.refund",
    
    // Product (Read Only)
    "product.read",
    
    // Analytics (Customer Analytics)
    "analytics.read",
    
    // Audit
    "audit.read"
  ]
};
