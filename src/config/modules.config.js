// src/config/modules.config.js

import { ADMIN_CONFIG } from "./admin.config";
import { IndustryConfigManager } from "../services/industryConfigManager";

import {
  LayoutDashboard,
  Users,
  Shield,
  Boxes,
  ShoppingCart,
  ClipboardCheck,
  FileSearch,
  Package,
  Tag,
} from "lucide-react";

/**
 * IMPORTANT RULES (DO NOT BREAK):
 * - `id` MUST match tenantConfig.enabledModules
 * - `permission` must exist in PERMISSION_MATRIX
 * - `enabled` controls global availability (app-level)
 * - tenantConfig controls tenant-level visibility
 */

// Base module definitions
const BASE_MODULES = [
  {
    id: "dashboard",
    section: "core",
    icon: LayoutDashboard,
    route: "/admin",
    permission: null, // always visible
  },

  {
    id: "users",
    section: "core",
    icon: Users,
    route: "/admin/users",
    permission: "user.read",
  },

  {
    id: "roles",
    section: "core",
    icon: Shield,
    route: "/admin/roles",
    permission: "role.read",
  },

  {
    id: "products",
    section: "operations",
    icon: Package,
    route: "/admin/products",
    permission: "product.read",
  },

  {
    id: "inventory",
    section: "operations",
    icon: Boxes,
    route: "/admin/inventory",
    permission: "inventory.read",
    enabled: ADMIN_CONFIG.modules.inventory,
  },

  {
    id: "pricing",
    section: "operations",
    icon: Tag,
    route: "/admin/pricing",
    permission: "pricing.read",
    enabled: ADMIN_CONFIG.modules.pricing,
  },

  {
    id: "orders",
    section: "operations",
    icon: ShoppingCart,
    route: "/admin/orders",
    permission: "order.read",
  },

  {
    id: "approvals",
    section: "operations",
    icon: ClipboardCheck,
    route: "/admin/approvals",
    permission: "order.approve",
  },

  {
    id: "audit",
    section: "system",
    icon: FileSearch,
    route: "/admin/audit",
    permission: "audit.read",
  },
];

// Get dynamic modules with industry configuration
export const getModules = () => {
  const config = IndustryConfigManager.getConfig();
  
  return BASE_MODULES.map(module => {
    const moduleConfig = config.modules?.[module.id];
    
    return {
      ...module,
      label: moduleConfig?.label || module.id,
      enabled: moduleConfig?.enabled !== false && (module.enabled !== false),
      order: moduleConfig?.order || 999
    };
  }).sort((a, b) => a.order - b.order);
};

// Legacy export for backward compatibility
export const MODULES = getModules();
