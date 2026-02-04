// Core permission categories for any business type
export const PERMISSION_CATEGORIES = {
  // User Management
  USER: {
    'user.read': 'View users',
    'user.create': 'Create users',
    'user.update': 'Update users',
    'user.delete': 'Delete users',
    'user.activate': 'Activate/Deactivate users',
    'user.reset_password': 'Reset user passwords',
    'user.assign_role': 'Assign roles to users',
    'user.bulk_operations': 'Bulk user operations',
  },

  // Role & Permission Management
  ROLE: {
    'role.read': 'View roles',
    'role.create': 'Create roles',
    'role.update': 'Update roles',
    'role.delete': 'Delete roles',
    'role.assign_permissions': 'Assign permissions to roles',
    'permission.read': 'View permissions',
    'permission.create': 'Create custom permissions',
  },

  // Product Management (Universal)
  PRODUCT: {
    'product.read': 'View products',
    'product.create': 'Create products',
    'product.update': 'Update products',
    'product.delete': 'Delete products',
    'product.bulk_import': 'Bulk import products',
    'product.categories': 'Manage product categories',
    'product.variants': 'Manage product variants',
    'product.raw_materials': 'Manage raw materials',
    'product.finished_goods': 'Manage finished goods',
  },

  // Inventory Management
  INVENTORY: {
    'inventory.read': 'View inventory',
    'inventory.update': 'Update inventory levels',
    'inventory.transfer': 'Transfer inventory',
    'inventory.adjust': 'Adjust inventory',
    'inventory.track': 'Track inventory movements',
    'inventory.warehouse': 'Manage warehouses',
    'inventory.factory_level': 'Factory-level inventory',
    'inventory.bulk_operations': 'Bulk inventory operations',
  },

  // Pricing Management
  PRICING: {
    'pricing.read': 'View pricing',
    'pricing.create': 'Create pricing rules',
    'pricing.update': 'Update pricing',
    'pricing.base_price': 'Set base prices',
    'pricing.resale_price': 'Set resale prices',
    'pricing.discount': 'Apply discounts',
    'pricing.discount_limits': 'Set discount limits',
    'pricing.bulk_pricing': 'Manage bulk pricing',
  },

  // Order Management
  ORDER: {
    'order.read': 'View orders',
    'order.create': 'Create orders',
    'order.update': 'Update orders',
    'order.cancel': 'Cancel orders',
    'order.approve': 'Approve orders',
    'order.bulk_orders': 'Handle bulk orders',
    'order.status_change': 'Change order status',
    'order.refund': 'Process refunds',
    'order.refund_approve': 'Approve refunds',
  },

  // Customer Management
  CUSTOMER: {
    'customer.read': 'View customers',
    'customer.create': 'Create customers',
    'customer.update': 'Update customers',
    'customer.delete': 'Delete customers',
    'customer.activate': 'Activate/Deactivate customers',
    'customer.reset_password': 'Reset customer passwords',
    'customer.categories': 'Manage customer categories',
    'customer.tags': 'Manage customer tags',
    'customer.data_limited': 'Limited customer data access',
  },

  // Manufacturing (Industry-specific)
  MANUFACTURING: {
    'manufacturing.read': 'View manufacturing data',
    'manufacturing.create': 'Create production records',
    'manufacturing.update': 'Update production records',
    'manufacturing.control': 'Control production',
    'manufacturing.reports': 'Manufacturing reports',
    'manufacturing.readonly': 'Read-only manufacturing data',
  },

  // Distribution & Logistics
  DISTRIBUTION: {
    'distribution.read': 'View distribution',
    'distribution.manage': 'Manage distributors',
    'distribution.territories': 'Assign territories',
    'distribution.logistics': 'Track logistics',
    'distribution.partners': 'Manage delivery partners',
  },

  // Financial & Compliance
  FINANCE: {
    'finance.read': 'View financial data',
    'finance.transactions': 'Manage transactions',
    'finance.approve_large': 'Approve large transactions',
    'finance.tax_settings': 'Manage tax settings',
    'finance.compliance': 'Compliance settings',
    'finance.reports': 'Financial reports',
  },

  // Analytics & Reporting
  ANALYTICS: {
    'analytics.read': 'View analytics',
    'analytics.sales': 'Sales analytics',
    'analytics.export': 'Export reports',
    'analytics.custom': 'Create custom reports',
    'analytics.dashboard': 'Access dashboards',
  },

  // System Administration
  SYSTEM: {
    'system.settings': 'System settings',
    'system.modules': 'Manage modules',
    'system.integrations': 'Manage integrations',
    'system.backup': 'System backup',
    'system.maintenance': 'System maintenance',
  },

  // Audit & Security
  AUDIT: {
    'audit.read': 'View audit logs',
    'audit.export': 'Export audit logs',
    'audit.security': 'Security monitoring',
    'audit.compliance': 'Compliance auditing',
  },

  // Workflow & Approvals
  WORKFLOW: {
    'workflow.read': 'View workflows',
    'workflow.create': 'Create workflows',
    'workflow.approve': 'Approve workflow items',
    'workflow.two_step': 'Two-step approval',
    'workflow.threshold': 'Threshold-based approval',
  }
};

// Flatten all permissions for easy access
export const ALL_PERMISSIONS = Object.values(PERMISSION_CATEGORIES)
  .reduce((acc, category) => ({ ...acc, ...category }), {});

// Get all permission keys
export const PERMISSION_KEYS = Object.keys(ALL_PERMISSIONS);