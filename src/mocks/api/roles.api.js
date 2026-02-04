import { PERMISSION_MATRIX } from "../../permissions/permissionMatrix";
import { ADMIN_CONFIG } from "../../config/admin.config";
import { simulateLatency, simulateError } from "../latency";

// Mock roles data
let mockRoles = Object.entries(PERMISSION_MATRIX).map(([roleKey, permissions]) => ({
  id: roleKey,
  name: ADMIN_CONFIG.roles[roleKey] || roleKey,
  key: roleKey,
  permissions: permissions,
  userCount: Math.floor(Math.random() * 100) + 1,
  description: getRoleDescription(roleKey),
  active: true,
  isDefault: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
}));

function getRoleDescription(roleKey) {
  const descriptions = {
    SuperAdmin: "Full system access with all permissions",
    ManufacturerAdmin: "Manages products, inventory, manufacturing operations, and production records",
    WholesalerAdmin: "Handles wholesale operations, bulk inventory, and territory management",
    SellerAdmin: "Manages retail operations, customers, and local inventory",
    CustomerAdmin: "Manages customer accounts, orders, and customer service operations"
  };
  return descriptions[roleKey] || "Custom role with specific permissions";
}

export const rolesApi = {
  // Get all roles
  async getRoles(userPermissions = []) {
    await simulateLatency();
    
    if (Math.random() < 0.05) {
      throw simulateError("Failed to fetch roles");
    }

    // Check permission
    if (!userPermissions.includes("*") && !userPermissions.includes("role.read")) {
      throw new Error("Insufficient permissions to view roles");
    }

    // Load custom roles from localStorage
    const customRoles = JSON.parse(localStorage.getItem('customRoles') || '[]');
    return [...mockRoles, ...customRoles];
  },

  // Get role by ID
  async getRoleById(id, userPermissions = []) {
    await simulateLatency();
    
    if (!userPermissions.includes("*") && !userPermissions.includes("role.read")) {
      throw new Error("Insufficient permissions to view role");
    }

    const customRoles = JSON.parse(localStorage.getItem('customRoles') || '[]');
    const allRoles = [...mockRoles, ...customRoles];
    const role = allRoles.find(r => r.id === id);
    
    if (!role) {
      throw new Error("Role not found");
    }
    
    return role;
  },

  // Create new role
  async createRole(roleData, userPermissions = []) {
    await simulateLatency();
    
    if (Math.random() < 0.1) {
      throw simulateError("Failed to create role");
    }

    if (!userPermissions.includes("*") && !userPermissions.includes("role.create")) {
      throw new Error("Insufficient permissions to create role");
    }

    const newRole = {
      ...roleData,
      id: roleData.key,
      userCount: 0,
      isDefault: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Save to localStorage
    const customRoles = JSON.parse(localStorage.getItem('customRoles') || '[]');
    customRoles.push(newRole);
    localStorage.setItem('customRoles', JSON.stringify(customRoles));

    return newRole;
  },

  // Update role
  async updateRole(id, updates, userPermissions = []) {
    await simulateLatency();
    
    if (Math.random() < 0.1) {
      throw simulateError("Failed to update role");
    }

    if (!userPermissions.includes("*") && !userPermissions.includes("role.update")) {
      throw new Error("Insufficient permissions to update role");
    }

    const customRoles = JSON.parse(localStorage.getItem('customRoles') || '[]');
    const roleIndex = customRoles.findIndex(r => r.id === id);
    
    if (roleIndex === -1) {
      // Check if it's a default role
      const defaultRole = mockRoles.find(r => r.id === id);
      if (defaultRole?.isDefault) {
        throw new Error("Cannot update default system roles");
      }
      throw new Error("Role not found");
    }

    customRoles[roleIndex] = {
      ...customRoles[roleIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    localStorage.setItem('customRoles', JSON.stringify(customRoles));
    return customRoles[roleIndex];
  },

  // Delete role
  async deleteRole(id, userPermissions = []) {
    await simulateLatency();
    
    if (Math.random() < 0.1) {
      throw simulateError("Failed to delete role");
    }

    if (!userPermissions.includes("*") && !userPermissions.includes("role.delete")) {
      throw new Error("Insufficient permissions to delete role");
    }

    // Check if it's a default role
    const defaultRole = mockRoles.find(r => r.id === id);
    if (defaultRole?.isDefault) {
      throw new Error("Cannot delete default system roles");
    }

    const customRoles = JSON.parse(localStorage.getItem('customRoles') || '[]');
    const filteredRoles = customRoles.filter(r => r.id !== id);
    
    if (filteredRoles.length === customRoles.length) {
      throw new Error("Role not found");
    }

    localStorage.setItem('customRoles', JSON.stringify(filteredRoles));
    return { success: true };
  },

  // Assign role to user
  async assignRole(userId, roleId, userPermissions = []) {
    await simulateLatency();
    
    if (!userPermissions.includes("*") && !userPermissions.includes("user.assign_role")) {
      throw new Error("Insufficient permissions to assign roles");
    }

    // Mock implementation - in real app would update user record
    return { success: true, userId, roleId };
  }
};