import { useState, useEffect } from "react";
import { Shield, Users, Edit, Trash2, Plus, Eye } from "lucide-react";
import { ALL_PERMISSIONS } from "../permissions/permissionRegistry";
import CreateRoleModal from "../components/modals/CreateRoleModal";
import { rolesApi } from "../mocks/api/roles.api";
import { useAuth } from "../providers/AuthProvider";
import { useCan } from "../permissions/useCan";

export default function RolesManagement() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showPermissions, setShowPermissions] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  const { user } = useAuth();
  const { can } = useCan();

  const loadRoles = async () => {
    try {
      setLoading(true);
      setError(null);
      const rolesData = await rolesApi.getRoles(user?.permissions || []);
      setRoles(rolesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = async (newRole) => {
    try {
      await rolesApi.createRole(newRole, user?.permissions || []);
      await loadRoles();
    } catch (err) {
      alert(`Error creating role: ${err.message}`);
    }
  };

  const handleDeleteRole = async (roleId) => {
    try {
      await rolesApi.deleteRole(roleId, user?.permissions || []);
      await loadRoles();
    } catch (err) {
      alert(`Error deleting role: ${err.message}`);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);

  const getRoleDescription = (roleKey) => {
    const descriptions = {
      SuperAdmin: "Full system access with all permissions",
      ManufacturerAdmin: "Manages products, inventory, and manufacturing operations",
      WholesalerAdmin: "Handles wholesale operations and user management",
      SellerAdmin: "Basic seller operations and order management"
    };
    return descriptions[roleKey] || "Custom role with specific permissions";
  };

  const getPermissionCount = (permissions) => {
    if (permissions.includes("*")) return "All";
    return permissions.length;
  };

  const getRoleColor = (roleKey) => {
    const colors = {
      SuperAdmin: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
      ManufacturerAdmin: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
      WholesalerAdmin: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
      SellerAdmin: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
    };
    return colors[roleKey] || "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
  };

  const handleViewPermissions = (role) => {
    setSelectedRole(role);
    setShowPermissions(true);
  };

  const PermissionsModal = () => {
    if (!showPermissions || !selectedRole) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {selectedRole.name} Permissions
            </h3>
            <button
              onClick={() => setShowPermissions(false)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-2">
            {selectedRole.permissions.includes("*") ? (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="font-medium text-red-800 dark:text-red-400">
                  All Permissions (*)
                </div>
                <div className="text-sm text-red-600 dark:text-red-400">
                  This role has unrestricted access to all system features
                </div>
              </div>
            ) : (
              selectedRole.permissions.map((permission) => (
                <div
                  key={permission}
                  className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    {permission}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {getPermissionDescription(permission)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  const getPermissionDescription = (permission) => {
    return ALL_PERMISSIONS[permission] || "Custom permission";
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="text-red-800 font-medium">Error loading roles</h3>
          <p className="text-red-600 text-sm mt-1">{error}</p>
          <button 
            onClick={loadRoles}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Roles & Permissions
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage user roles and their permissions
          </p>
        </div>
        
        {can("role.create") && (
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Role
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div
            key={role.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {role.name}
                  </h3>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(role.key)}`}>
                    {role.key}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-1">
                <button
                  onClick={() => handleViewPermissions(role)}
                  className="p-1 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                  title="View permissions"
                >
                  <Eye className="w-4 h-4" />
                </button>
                {can("role.update") && (
                  <button
                    className="p-1 text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400"
                    title="Edit role"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                )}
                {can("role.delete") && (
                  <button
                    onClick={() => handleDeleteRole(role.id)}
                    disabled={role.isDefault}
                    className={`p-1 ${role.isDefault ? 'text-gray-300 cursor-not-allowed' : 'text-gray-400 hover:text-red-600 dark:hover:text-red-400'}`}
                    title={role.isDefault ? 'Cannot delete system role' : 'Delete role'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {role.description}
            </p>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <Users className="w-4 h-4" />
                <span>{role.userCount} users</span>
              </div>
              
              <div className="text-blue-600 dark:text-blue-400 font-medium">
                {getPermissionCount(role.permissions)} permissions
              </div>
            </div>
          </div>
        ))}
      </div>

      <PermissionsModal />
      <CreateRoleModal 
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleCreateRole}
      />
    </div>
  );
}