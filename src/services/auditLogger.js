// Audit logging service for tracking all user actions
export class AuditLogger {
  static logs = JSON.parse(localStorage.getItem('auditLogs') || '[]');
  static listeners = [];

  // Log an action
  static log(action, details = {}, user = null) {
    const logEntry = {
      id: `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      action,
      user: user ? {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      } : null,
      details,
      ip: this.getMockIP(),
      userAgent: navigator.userAgent,
      location: this.getMockLocation(),
      sessionId: this.getSessionId()
    };

    this.logs.unshift(logEntry); // Add to beginning for chronological order
    
    // Keep only last 1000 logs to prevent storage overflow
    if (this.logs.length > 1000) {
      this.logs = this.logs.slice(0, 1000);
    }

    this.saveLogs();
    this.notifyListeners('log_created', logEntry);

    return logEntry;
  }

  // Predefined action types with descriptions
  static actions = {
    // Authentication
    'auth.login': 'User logged in',
    'auth.logout': 'User logged out',
    'auth.failed_login': 'Failed login attempt',

    // User Management
    'user.create': 'Created user account',
    'user.update': 'Updated user information',
    'user.delete': 'Deleted user account',
    'user.activate': 'Activated user account',
    'user.deactivate': 'Deactivated user account',
    'user.reset_password': 'Reset user password',
    'user.role_change': 'Changed user role',

    // Role Management
    'role.create': 'Created new role',
    'role.update': 'Updated role permissions',
    'role.delete': 'Deleted role',
    'role.view': 'Viewed role details',

    // Product Management
    'product.create': 'Created new product',
    'product.update': 'Updated product information',
    'product.delete': 'Deleted product',
    'product.price_change': 'Changed product price',
    'product.status_change': 'Changed product status',

    // Order Management
    'order.create': 'Created new order',
    'order.update': 'Updated order details',
    'order.cancel': 'Cancelled order',
    'order.approve': 'Approved order',
    'order.reject': 'Rejected order',
    'order.status_change': 'Changed order status',

    // Approval Workflow
    'approval.create': 'Created approval request',
    'approval.approve': 'Approved request',
    'approval.reject': 'Rejected request',

    // System Actions
    'system.settings_change': 'Changed system settings',
    'system.backup': 'System backup performed',
    'system.maintenance': 'System maintenance performed',

    // Data Export
    'export.users': 'Exported user data',
    'export.orders': 'Exported order data',
    'export.products': 'Exported product data',
    'export.audit': 'Exported audit logs',

    // Security
    'security.permission_denied': 'Permission denied',
    'security.suspicious_activity': 'Suspicious activity detected'
  };

  // Helper methods for logging specific actions
  static logLogin(user) {
    return this.log('auth.login', {
      loginMethod: 'role_selection',
      previousLogin: this.getLastLogin(user.id)
    }, user);
  }

  static logLogout(user) {
    return this.log('auth.logout', {
      sessionDuration: this.getSessionDuration()
    }, user);
  }

  static logUserAction(action, targetUser, currentUser, additionalDetails = {}) {
    return this.log(action, {
      targetUserId: targetUser.id,
      targetUserName: targetUser.name,
      targetUserRole: targetUser.role,
      ...additionalDetails
    }, currentUser);
  }

  static logRoleAction(action, role, currentUser, additionalDetails = {}) {
    return this.log(action, {
      roleId: role.id,
      roleName: role.name,
      roleKey: role.key,
      permissionCount: role.permissions?.length || 0,
      ...additionalDetails
    }, currentUser);
  }

  static logProductAction(action, product, currentUser, additionalDetails = {}) {
    return this.log(action, {
      productId: product.id,
      productName: product.name,
      productSku: product.sku,
      productCategory: product.category,
      ...additionalDetails
    }, currentUser);
  }

  static logOrderAction(action, order, currentUser, additionalDetails = {}) {
    return this.log(action, {
      orderId: order.id,
      orderAmount: order.amount,
      orderStatus: order.status,
      customerName: order.customerName,
      ...additionalDetails
    }, currentUser);
  }

  static logApprovalAction(action, approval, currentUser, additionalDetails = {}) {
    return this.log(action, {
      approvalId: approval.id,
      approvalType: approval.type,
      requestedBy: approval.requestedBy,
      priority: approval.priority,
      ...additionalDetails
    }, currentUser);
  }

  static logPermissionDenied(action, resource, user) {
    return this.log('security.permission_denied', {
      attemptedAction: action,
      resource,
      userRole: user.role,
      userPermissions: user.permissions?.slice(0, 10) // Limit for storage
    }, user);
  }

  // Get filtered logs
  static getLogs(filters = {}) {
    let filteredLogs = [...this.logs];

    if (filters.action) {
      filteredLogs = filteredLogs.filter(log => 
        log.action.includes(filters.action)
      );
    }

    if (filters.user) {
      filteredLogs = filteredLogs.filter(log => 
        log.user?.name.toLowerCase().includes(filters.user.toLowerCase()) ||
        log.user?.email.toLowerCase().includes(filters.user.toLowerCase())
      );
    }

    if (filters.dateFrom) {
      filteredLogs = filteredLogs.filter(log => 
        new Date(log.timestamp) >= new Date(filters.dateFrom)
      );
    }

    if (filters.dateTo) {
      filteredLogs = filteredLogs.filter(log => 
        new Date(log.timestamp) <= new Date(filters.dateTo)
      );
    }

    if (filters.ip) {
      filteredLogs = filteredLogs.filter(log => 
        log.ip.includes(filters.ip)
      );
    }

    return filteredLogs;
  }

  // Get activity timeline for dashboard
  static getRecentActivity(limit = 10) {
    return this.logs.slice(0, limit);
  }

  // Get user activity
  static getUserActivity(userId, limit = 50) {
    return this.logs
      .filter(log => log.user?.id === userId)
      .slice(0, limit);
  }

  // Mock helper methods
  static getMockIP() {
    const ips = [
      '192.168.1.100',
      '10.0.0.50',
      '172.16.0.25',
      '203.0.113.45',
      '198.51.100.78'
    ];
    return ips[Math.floor(Math.random() * ips.length)];
  }

  static getMockLocation() {
    const locations = [
      'New York, NY',
      'San Francisco, CA',
      'London, UK',
      'Toronto, CA',
      'Sydney, AU',
      'Mumbai, IN'
    ];
    return locations[Math.floor(Math.random() * locations.length)];
  }

  static getSessionId() {
    let sessionId = sessionStorage.getItem('sessionId');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('sessionId', sessionId);
    }
    return sessionId;
  }

  static getLastLogin(userId) {
    const userLogs = this.logs.filter(log => 
      log.user?.id === userId && log.action === 'auth.login'
    );
    return userLogs.length > 1 ? userLogs[1].timestamp : null;
  }

  static getSessionDuration() {
    const sessionStart = sessionStorage.getItem('sessionStart');
    if (sessionStart) {
      return Math.floor((Date.now() - parseInt(sessionStart)) / 1000 / 60); // minutes
    }
    return 0;
  }

  // Storage methods
  static saveLogs() {
    localStorage.setItem('auditLogs', JSON.stringify(this.logs));
  }

  static clearLogs() {
    this.logs = [];
    this.saveLogs();
    this.notifyListeners('logs_cleared');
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
        console.error('Audit listener error:', error);
      }
    });
  }

  // Export logs
  static exportLogs(format = 'json') {
    const data = this.logs;
    const timestamp = new Date().toISOString().split('T')[0];
    
    if (format === 'csv') {
      const csv = this.convertToCSV(data);
      this.downloadFile(csv, `audit_logs_${timestamp}.csv`, 'text/csv');
    } else {
      const json = JSON.stringify(data, null, 2);
      this.downloadFile(json, `audit_logs_${timestamp}.json`, 'application/json');
    }
  }

  static convertToCSV(data) {
    const headers = ['Timestamp', 'Action', 'User', 'Role', 'IP', 'Location', 'Details'];
    const rows = data.map(log => [
      log.timestamp,
      log.action,
      log.user?.name || 'System',
      log.user?.role || 'N/A',
      log.ip,
      log.location,
      JSON.stringify(log.details)
    ]);
    
    return [headers, ...rows].map(row => 
      row.map(field => `"${field}"`).join(',')
    ).join('\n');
  }

  static downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}