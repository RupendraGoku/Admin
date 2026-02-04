// Business type configurations - easily customizable for any industry
export const BUSINESS_TYPES = {
  B2B_B2C_MANUFACTURING: {
    name: "B2B + B2C + Manufacturing",
    modules: [
      "dashboard", "users", "roles", "products", "manufacturing", 
      "inventory", "pricing", "orders", "customers", "distribution", 
      "approvals", "analytics", "audit"
    ],
    roles: ["SuperAdmin", "ManufacturerAdmin", "WholesalerAdmin", "SellerAdmin", "CustomerAdmin"],
    features: {
      manufacturing: true,
      multiTier: true,
      bulkOrders: true,
      territoryManagement: true,
      approvalWorkflows: true
    }
  },

  RETAIL_ONLY: {
    name: "Retail Business",
    modules: [
      "dashboard", "users", "roles", "products", "inventory", 
      "pricing", "orders", "customers", "analytics", "audit"
    ],
    roles: ["SuperAdmin", "SellerAdmin", "CustomerAdmin"],
    features: {
      manufacturing: false,
      multiTier: false,
      bulkOrders: false,
      territoryManagement: false,
      approvalWorkflows: false
    }
  },

  SAAS_PLATFORM: {
    name: "SaaS Platform",
    modules: [
      "dashboard", "users", "roles", "subscriptions", "billing", 
      "analytics", "support", "integrations", "audit"
    ],
    roles: ["SuperAdmin", "TenantAdmin", "UserAdmin", "SupportAdmin"],
    features: {
      multiTenant: true,
      subscriptions: true,
      apiManagement: true,
      webhooks: true
    }
  },

  HEALTHCARE: {
    name: "Healthcare Management",
    modules: [
      "dashboard", "users", "roles", "patients", "appointments", 
      "medical_records", "billing", "compliance", "audit"
    ],
    roles: ["SuperAdmin", "DoctorAdmin", "NurseAdmin", "ReceptionistAdmin"],
    features: {
      hipaaCompliance: true,
      appointmentScheduling: true,
      medicalRecords: true,
      prescriptionManagement: true
    }
  },

  EDUCATION: {
    name: "Educational Institution",
    modules: [
      "dashboard", "users", "roles", "students", "courses", 
      "grades", "attendance", "library", "analytics", "audit"
    ],
    roles: ["SuperAdmin", "TeacherAdmin", "StudentAdmin", "LibrarianAdmin"],
    features: {
      gradeManagement: true,
      attendanceTracking: true,
      courseManagement: true,
      librarySystem: true
    }
  }
};

// Dynamic filter configurations for different entities
export const FILTER_CONFIGURATIONS = {
  users: {
    default: ["role", "status", "department"],
    manufacturing: ["role", "status", "department", "factory_location", "shift"],
    retail: ["role", "status", "store_location"],
    saas: ["role", "status", "tenant", "subscription_tier"],
    healthcare: ["role", "status", "department", "specialization"],
    education: ["role", "status", "department", "grade_level"]
  },

  products: {
    default: ["category", "status", "price_range"],
    manufacturing: ["category", "status", "type", "raw_material", "production_stage"],
    retail: ["category", "status", "brand", "price_range", "stock_level"],
    saas: ["feature_set", "pricing_tier", "integration_type"],
    healthcare: ["category", "prescription_required", "manufacturer"],
    education: ["subject", "grade_level", "resource_type"]
  },

  orders: {
    default: ["status", "date_range", "amount_range"],
    manufacturing: ["status", "date_range", "order_type", "priority", "factory"],
    retail: ["status", "date_range", "payment_method", "delivery_type"],
    saas: ["subscription_type", "billing_cycle", "feature_usage"],
    healthcare: ["appointment_type", "insurance_status", "urgency"],
    education: ["course", "semester", "payment_status"]
  },

  customers: {
    default: ["status", "registration_date", "location"],
    manufacturing: ["tier", "volume", "territory", "contract_type"],
    retail: ["loyalty_tier", "purchase_frequency", "location"],
    saas: ["subscription_tier", "usage_level", "integration_count"],
    healthcare: ["insurance_type", "medical_history", "appointment_frequency"],
    education: ["grade_level", "enrollment_status", "program"]
  }
};

// Customizable field configurations
export const FIELD_CONFIGURATIONS = {
  user_fields: {
    default: ["name", "email", "role", "status", "created_at"],
    manufacturing: ["name", "email", "role", "status", "employee_id", "factory", "shift", "department"],
    retail: ["name", "email", "role", "status", "store", "commission_rate"],
    saas: ["name", "email", "role", "status", "tenant", "api_access"],
    healthcare: ["name", "email", "role", "status", "license_number", "specialization"],
    education: ["name", "email", "role", "status", "employee_id", "department", "subjects"]
  },

  product_fields: {
    default: ["name", "sku", "category", "price", "status"],
    manufacturing: ["name", "sku", "category", "type", "raw_materials", "production_time", "factory"],
    retail: ["name", "sku", "category", "brand", "price", "stock", "supplier"],
    saas: ["name", "feature_set", "pricing_tier", "api_endpoints", "usage_limits"],
    healthcare: ["name", "generic_name", "manufacturer", "dosage", "prescription_required"],
    education: ["name", "subject", "grade_level", "resource_type", "isbn"]
  }
};

// Approval workflow configurations
export const APPROVAL_WORKFLOWS = {
  order_approval: {
    manufacturing: {
      thresholds: [
        { amount: 10000, approvers: ["ManagerAdmin"] },
        { amount: 50000, approvers: ["ManufacturerAdmin"] },
        { amount: 100000, approvers: ["ManufacturerAdmin", "FinanceAdmin"] }
      ]
    },
    retail: {
      thresholds: [
        { amount: 1000, approvers: ["SellerAdmin"] },
        { amount: 5000, approvers: ["StoreManagerAdmin"] }
      ]
    }
  },

  user_creation: {
    manufacturing: {
      roles: ["ManufacturerAdmin", "HRAdmin"]
    },
    retail: {
      roles: ["StoreManagerAdmin"]
    }
  },

  pricing_changes: {
    manufacturing: {
      percentage: 10,
      approvers: ["ManufacturerAdmin", "PricingAdmin"]
    },
    retail: {
      percentage: 5,
      approvers: ["SellerAdmin"]
    }
  }
};