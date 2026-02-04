// Industry Configuration Manager - The Killer Feature
export class IndustryConfigManager {
  static config = JSON.parse(localStorage.getItem('industryConfig') || '{}');
  static listeners = [];

  // Default configuration
  static defaultConfig = {
    modules: {
      dashboard: { enabled: true, label: 'Dashboard', order: 1 },
      users: { enabled: true, label: 'Users', order: 2 },
      roles: { enabled: true, label: 'Roles & Access', order: 3 },
      products: { enabled: true, label: 'Products', order: 4 },
      inventory: { enabled: true, label: 'Inventory', order: 5 },
      pricing: { enabled: true, label: 'Pricing', order: 6 },
      orders: { enabled: true, label: 'Orders', order: 7 },
      approvals: { enabled: true, label: 'Approvals', order: 8 },
      audit: { enabled: true, label: 'Audit Logs', order: 9 }
    },
    roles: {
      SuperAdmin: 'Super Admin',
      ManufacturerAdmin: 'Manufacturer Admin',
      WholesalerAdmin: 'Wholesaler Admin',
      SellerAdmin: 'Seller Admin',
      CustomerAdmin: 'Customer Admin'
    },
    filters: {
      users: ['role', 'status', 'department', 'location'],
      products: ['category', 'status', 'type', 'supplier'],
      orders: ['status', 'date_range', 'amount_range', 'customer'],
      customers: ['status', 'tier', 'location', 'registration_date']
    },
    permissions: {
      // Custom permission overrides
    },
    branding: {
      appName: 'Admin Panel',
      primaryColor: '#3B82F6',
      logo: null
    },
    features: {
      darkMode: true,
      notifications: true,
      exports: true,
      bulkOperations: true
    }
  };

  // Initialize configuration
  static init() {
    if (Object.keys(this.config).length === 0) {
      this.config = { ...this.defaultConfig };
      this.saveConfig();
    }
  }

  // Get current configuration
  static getConfig() {
    return { ...this.config };
  }

  // Update module configuration
  static updateModule(moduleId, updates) {
    if (!this.config.modules) this.config.modules = {};
    
    this.config.modules[moduleId] = {
      ...this.config.modules[moduleId],
      ...updates
    };
    
    this.saveConfig();
    this.notifyListeners('module_updated', { moduleId, updates });
  }

  // Enable/disable module
  static toggleModule(moduleId, enabled) {
    this.updateModule(moduleId, { enabled });
  }

  // Rename module
  static renameModule(moduleId, newLabel) {
    this.updateModule(moduleId, { label: newLabel });
  }

  // Reorder modules
  static reorderModules(moduleOrder) {
    Object.keys(moduleOrder).forEach(moduleId => {
      if (this.config.modules[moduleId]) {
        this.config.modules[moduleId].order = moduleOrder[moduleId];
      }
    });
    
    this.saveConfig();
    this.notifyListeners('modules_reordered', moduleOrder);
  }

  // Update role configuration
  static updateRole(roleKey, newLabel) {
    if (!this.config.roles) this.config.roles = {};
    
    this.config.roles[roleKey] = newLabel;
    this.saveConfig();
    this.notifyListeners('role_updated', { roleKey, newLabel });
  }

  // Update filters for entity
  static updateFilters(entityType, filters) {
    if (!this.config.filters) this.config.filters = {};
    
    this.config.filters[entityType] = filters;
    this.saveConfig();
    this.notifyListeners('filters_updated', { entityType, filters });
  }

  // Update branding
  static updateBranding(brandingUpdates) {
    this.config.branding = {
      ...this.config.branding,
      ...brandingUpdates
    };
    
    this.saveConfig();
    this.notifyListeners('branding_updated', brandingUpdates);
  }

  // Update features
  static updateFeatures(featureUpdates) {
    this.config.features = {
      ...this.config.features,
      ...featureUpdates
    };
    
    this.saveConfig();
    this.notifyListeners('features_updated', featureUpdates);
  }

  // Get enabled modules in order
  static getEnabledModules() {
    if (!this.config.modules) return [];
    
    return Object.entries(this.config.modules)
      .filter(([_, module]) => module.enabled)
      .sort((a, b) => (a[1].order || 999) - (b[1].order || 999))
      .map(([id, module]) => ({ id, ...module }));
  }

  // Get module configuration
  static getModule(moduleId) {
    return this.config.modules?.[moduleId] || this.defaultConfig.modules[moduleId];
  }

  // Get role label
  static getRoleLabel(roleKey) {
    return this.config.roles?.[roleKey] || this.defaultConfig.roles[roleKey] || roleKey;
  }

  // Get filters for entity
  static getFilters(entityType) {
    return this.config.filters?.[entityType] || this.defaultConfig.filters[entityType] || [];
  }

  // Apply industry template
  static applyTemplate(templateName) {
    const templates = {
      manufacturing: {
        modules: {
          dashboard: { enabled: true, label: 'Dashboard', order: 1 },
          users: { enabled: true, label: 'Employees', order: 2 },
          roles: { enabled: true, label: 'Access Control', order: 3 },
          products: { enabled: true, label: 'Products', order: 4 },
          inventory: { enabled: true, label: 'Inventory', order: 5 },
          pricing: { enabled: true, label: 'Pricing', order: 6 },
          orders: { enabled: true, label: 'Production Orders', order: 7 },
          approvals: { enabled: true, label: 'Approvals', order: 8 },
          audit: { enabled: true, label: 'Activity Logs', order: 9 }
        },
        roles: {
          SuperAdmin: 'Plant Manager',
          ManufacturerAdmin: 'Production Manager',
          WholesalerAdmin: 'Distribution Manager',
          SellerAdmin: 'Sales Manager',
          CustomerAdmin: 'Customer Service'
        },
        branding: {
          appName: 'Manufacturing Control Panel',
          primaryColor: '#059669'
        }
      },
      retail: {
        modules: {
          dashboard: { enabled: true, label: 'Dashboard', order: 1 },
          users: { enabled: true, label: 'Staff', order: 2 },
          roles: { enabled: true, label: 'Roles', order: 3 },
          products: { enabled: true, label: 'Catalog', order: 4 },
          inventory: { enabled: true, label: 'Stock', order: 5 },
          pricing: { enabled: false, label: 'Pricing', order: 6 },
          orders: { enabled: true, label: 'Sales', order: 7 },
          approvals: { enabled: false, label: 'Approvals', order: 8 },
          audit: { enabled: true, label: 'Reports', order: 9 }
        },
        roles: {
          SuperAdmin: 'Store Manager',
          SellerAdmin: 'Sales Associate',
          CustomerAdmin: 'Customer Support'
        },
        branding: {
          appName: 'Retail Management System',
          primaryColor: '#DC2626'
        }
      },
      saas: {
        modules: {
          dashboard: { enabled: true, label: 'Dashboard', order: 1 },
          users: { enabled: true, label: 'Users', order: 2 },
          roles: { enabled: true, label: 'Permissions', order: 3 },
          products: { enabled: true, label: 'Features', order: 4 },
          inventory: { enabled: false, label: 'Inventory', order: 5 },
          pricing: { enabled: true, label: 'Subscriptions', order: 6 },
          orders: { enabled: true, label: 'Billing', order: 7 },
          approvals: { enabled: true, label: 'Approvals', order: 8 },
          audit: { enabled: true, label: 'Activity', order: 9 }
        },
        roles: {
          SuperAdmin: 'Platform Admin',
          ManufacturerAdmin: 'Tenant Admin',
          SellerAdmin: 'User Admin'
        },
        branding: {
          appName: 'SaaS Control Panel',
          primaryColor: '#7C3AED'
        }
      }
    };

    const template = templates[templateName];
    if (template) {
      this.config = {
        ...this.config,
        ...template
      };
      
      this.saveConfig();
      this.notifyListeners('template_applied', templateName);
    }
  }

  // Reset to defaults
  static resetToDefaults() {
    this.config = { ...this.defaultConfig };
    this.saveConfig();
    this.notifyListeners('config_reset');
  }

  // Export configuration
  static exportConfig() {
    const configData = JSON.stringify(this.config, null, 2);
    const blob = new Blob([configData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `industry_config_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Import configuration
  static importConfig(configData) {
    try {
      const newConfig = typeof configData === 'string' ? JSON.parse(configData) : configData;
      this.config = { ...this.defaultConfig, ...newConfig };
      this.saveConfig();
      this.notifyListeners('config_imported', newConfig);
      return true;
    } catch (error) {
      console.error('Failed to import configuration:', error);
      return false;
    }
  }

  // Save configuration
  static saveConfig() {
    localStorage.setItem('industryConfig', JSON.stringify(this.config));
  }

  // Event listeners
  static addListener(callback) {
    this.listeners.push(callback);
  }

  static removeListener(callback) {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  static notifyListeners(event, data) {
    this.listeners.forEach(callback => {
      try {
        callback(event, data);
      } catch (error) {
        console.error('Config listener error:', error);
      }
    });
  }
}

// Initialize on load
IndustryConfigManager.init();