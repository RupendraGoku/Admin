// Workflow engine for approval simulation
export class WorkflowEngine {
  static workflows = JSON.parse(localStorage.getItem('workflows') || '[]');
  static listeners = [];

  // Workflow rules configuration
  static rules = {
    discount: {
      threshold: 20,
      approvers: ['ManufacturerAdmin', 'SuperAdmin'],
      type: 'Discount Approval'
    },
    order: {
      threshold: 10000,
      approvers: ['ManufacturerAdmin', 'SuperAdmin'],
      type: 'Large Order Approval'
    },
    user_creation: {
      approvers: ['SuperAdmin'],
      type: 'User Creation Approval'
    },
    pricing_change: {
      threshold: 15,
      approvers: ['ManufacturerAdmin', 'SuperAdmin'],
      type: 'Pricing Change Approval'
    }
  };

  // Trigger workflow approval
  static async triggerApproval(workflowType, data, requestedBy) {
    const rule = this.rules[workflowType];
    if (!rule) return { approved: true, message: 'No approval required' };

    // Check if approval is needed
    const needsApproval = this.needsApproval(workflowType, data);
    if (!needsApproval) {
      return { approved: true, message: 'Auto-approved - within limits' };
    }

    // Create approval request
    const approvalRequest = {
      id: `approval_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: rule.type,
      workflowType,
      data,
      requestedBy,
      requestedAt: new Date().toISOString(),
      status: 'pending',
      approvers: rule.approvers,
      priority: this.getPriority(workflowType, data),
      description: this.getDescription(workflowType, data)
    };

    // Add to workflows
    this.workflows.push(approvalRequest);
    this.saveWorkflows();
    this.notifyListeners('approval_created', approvalRequest);

    return { 
      approved: false, 
      message: 'Approval request created',
      approvalId: approvalRequest.id 
    };
  }

  // Check if approval is needed based on rules
  static needsApproval(workflowType, data) {
    const rule = this.rules[workflowType];
    
    switch (workflowType) {
      case 'discount':
        return data.percentage > rule.threshold;
      case 'order':
        return data.amount > rule.threshold;
      case 'pricing_change':
        return data.changePercentage > rule.threshold;
      case 'user_creation':
        return true; // Always needs approval
      default:
        return false;
    }
  }

  // Get priority based on workflow type and data
  static getPriority(workflowType, data) {
    switch (workflowType) {
      case 'discount':
        return data.percentage > 50 ? 'high' : data.percentage > 30 ? 'medium' : 'low';
      case 'order':
        return data.amount > 50000 ? 'high' : data.amount > 20000 ? 'medium' : 'low';
      case 'user_creation':
        return 'medium';
      case 'pricing_change':
        return data.changePercentage > 25 ? 'high' : 'medium';
      default:
        return 'low';
    }
  }

  // Get description for approval request
  static getDescription(workflowType, data) {
    switch (workflowType) {
      case 'discount':
        return `${data.percentage}% discount on ${data.productName || 'product'} - exceeds ${this.rules.discount.threshold}% limit`;
      case 'order':
        return `Order #${data.orderId} worth $${data.amount.toLocaleString()} - exceeds $${this.rules.order.threshold.toLocaleString()} limit`;
      case 'user_creation':
        return `New user account creation for ${data.userName} with role ${data.role}`;
      case 'pricing_change':
        return `${data.changePercentage}% price change for ${data.productName} - exceeds ${this.rules.pricing_change.threshold}% limit`;
      default:
        return 'Approval required';
    }
  }

  // Approve workflow
  static async approveWorkflow(approvalId, approvedBy, comments = '') {
    const workflow = this.workflows.find(w => w.id === approvalId);
    if (!workflow) throw new Error('Approval request not found');

    if (workflow.status !== 'pending') {
      throw new Error('Approval request is no longer pending');
    }

    // Check if user can approve
    const userRole = approvedBy.role;
    if (!workflow.approvers.includes(userRole) && !approvedBy.permissions.includes('*')) {
      throw new Error('Insufficient permissions to approve this request');
    }

    // Update workflow
    workflow.status = 'approved';
    workflow.approvedBy = approvedBy.name;
    workflow.approvedAt = new Date().toISOString();
    workflow.comments = comments;

    this.saveWorkflows();
    this.notifyListeners('approval_approved', workflow);

    return workflow;
  }

  // Reject workflow
  static async rejectWorkflow(approvalId, rejectedBy, reason = '') {
    const workflow = this.workflows.find(w => w.id === approvalId);
    if (!workflow) throw new Error('Approval request not found');

    if (workflow.status !== 'pending') {
      throw new Error('Approval request is no longer pending');
    }

    // Check if user can reject
    const userRole = rejectedBy.role;
    if (!workflow.approvers.includes(userRole) && !rejectedBy.permissions.includes('*')) {
      throw new Error('Insufficient permissions to reject this request');
    }

    // Update workflow
    workflow.status = 'rejected';
    workflow.rejectedBy = rejectedBy.name;
    workflow.rejectedAt = new Date().toISOString();
    workflow.rejectionReason = reason;

    this.saveWorkflows();
    this.notifyListeners('approval_rejected', workflow);

    return workflow;
  }

  // Get pending approvals for user
  static getPendingApprovals(userRole, userPermissions = []) {
    return this.workflows.filter(w => 
      w.status === 'pending' && 
      (w.approvers.includes(userRole) || userPermissions.includes('*'))
    );
  }

  // Get all workflows with filtering
  static getWorkflows(filters = {}) {
    let filtered = [...this.workflows];

    if (filters.status) {
      filtered = filtered.filter(w => w.status === filters.status);
    }

    if (filters.type) {
      filtered = filtered.filter(w => w.workflowType === filters.type);
    }

    if (filters.priority) {
      filtered = filtered.filter(w => w.priority === filters.priority);
    }

    return filtered.sort((a, b) => new Date(b.requestedAt) - new Date(a.requestedAt));
  }

  // Save workflows to localStorage
  static saveWorkflows() {
    localStorage.setItem('workflows', JSON.stringify(this.workflows));
  }

  // Add event listener
  static addListener(callback) {
    this.listeners.push(callback);
  }

  // Remove event listener
  static removeListener(callback) {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  // Notify listeners
  static notifyListeners(event, data) {
    this.listeners.forEach(callback => {
      try {
        callback(event, data);
      } catch (error) {
        console.error('Workflow listener error:', error);
      }
    });
  }

  // Simulate workflow examples
  static simulateDiscountWorkflow(productName, discountPercentage, requestedBy) {
    return this.triggerApproval('discount', {
      productName,
      percentage: discountPercentage,
      originalPrice: 100,
      discountedPrice: 100 - (100 * discountPercentage / 100)
    }, requestedBy);
  }

  static simulateOrderWorkflow(orderId, orderAmount, requestedBy) {
    return this.triggerApproval('order', {
      orderId,
      amount: orderAmount,
      items: Math.floor(orderAmount / 100)
    }, requestedBy);
  }

  static simulateUserCreationWorkflow(userName, userRole, requestedBy) {
    return this.triggerApproval('user_creation', {
      userName,
      role: userRole,
      email: `${userName.toLowerCase()}@company.com`
    }, requestedBy);
  }
}