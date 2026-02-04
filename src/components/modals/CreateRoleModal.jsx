import { useState } from "react";
import { Shield, Plus, X, Check, AlertTriangle } from "lucide-react";
import { PERMISSION_CATEGORIES, ALL_PERMISSIONS } from "../../permissions/permissionRegistry";

export default function CreateRoleModal({ open, onClose, onSave }) {
  const [roleData, setRoleData] = useState({
    name: "",
    key: "",
    description: "",
    permissions: [],
    limitations: {},
    active: true
  });

  const [selectedCategory, setSelectedCategory] = useState("USER");

  const handlePermissionToggle = (permission) => {
    setRoleData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const handleCategorySelectAll = (category) => {
    const categoryPermissions = Object.keys(PERMISSION_CATEGORIES[category]);
    const allSelected = categoryPermissions.every(p => roleData.permissions.includes(p));
    
    if (allSelected) {
      // Remove all category permissions
      setRoleData(prev => ({
        ...prev,
        permissions: prev.permissions.filter(p => !categoryPermissions.includes(p))
      }));
    } else {
      // Add all category permissions
      setRoleData(prev => ({
        ...prev,
        permissions: [...new Set([...prev.permissions, ...categoryPermissions])]
      }));
    }
  };

  const handleSave = () => {
    if (!roleData.name || !roleData.key) return;
    
    const newRole = {
      ...roleData,
      id: roleData.key,
      createdAt: new Date().toISOString(),
      userCount: 0
    };
    
    onSave(newRole);
    onClose();
    
    // Reset form
    setRoleData({
      name: "",
      key: "",
      description: "",
      permissions: [],
      limitations: {},
      active: true
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Create New Role
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Left Panel - Role Info */}
          <div className="w-1/3 p-6 border-r border-gray-200 dark:border-gray-700">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Role Name
                </label>
                <input
                  type="text"
                  value={roleData.name}
                  onChange={(e) => setRoleData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="e.g., Store Manager"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Role Key
                </label>
                <input
                  type="text"
                  value={roleData.key}
                  onChange={(e) => setRoleData(prev => ({ ...prev, key: e.target.value.replace(/\s+/g, '') }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="e.g., StoreManagerAdmin"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={roleData.description}
                  onChange={(e) => setRoleData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Describe the role's responsibilities..."
                />
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Selected Permissions: {roleData.permissions.length}
                </div>
                <div className="mt-2 max-h-32 overflow-y-auto">
                  {roleData.permissions.map(permission => (
                    <div key={permission} className="text-xs text-blue-600 dark:text-blue-400">
                      {permission}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Permissions */}
          <div className="flex-1 flex flex-col">
            {/* Category Tabs */}
            <div className="flex overflow-x-auto border-b border-gray-200 dark:border-gray-700">
              {Object.keys(PERMISSION_CATEGORIES).map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-3 text-sm font-medium whitespace-nowrap ${
                    selectedCategory === category
                      ? "border-b-2 border-blue-500 text-blue-600 dark:text-blue-400"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  {category.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* Permissions List */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  {selectedCategory.replace('_', ' ')} Permissions
                </h3>
                <button
                  onClick={() => handleCategorySelectAll(selectedCategory)}
                  className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  {Object.keys(PERMISSION_CATEGORIES[selectedCategory]).every(p => 
                    roleData.permissions.includes(p)
                  ) ? "Deselect All" : "Select All"}
                </button>
              </div>

              <div className="space-y-2">
                {Object.entries(PERMISSION_CATEGORIES[selectedCategory]).map(([permission, description]) => (
                  <label
                    key={permission}
                    className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={roleData.permissions.includes(permission)}
                      onChange={() => handlePermissionToggle(permission)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {permission}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {description}
                      </div>
                    </div>
                    {roleData.permissions.includes(permission) && (
                      <Check className="w-4 h-4 text-green-500" />
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <AlertTriangle className="w-4 h-4" />
            <span>Changes will be applied immediately</span>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!roleData.name || !roleData.key}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-md"
            >
              Create Role
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}