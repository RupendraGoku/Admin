import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider";

export default function Login() {
  const { loginAs, isAuthenticated } = useAuth();
  const [selectedRole, setSelectedRole] = useState("superadmin");

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const roles = [
    { key: "superadmin", label: "Super Admin", desc: "Full access to all features" },
    { key: "manufacturer", label: "Manufacturer Admin", desc: "Manage products, inventory, and manufacturing" },
    { key: "wholesaler", label: "Wholesaler Admin", desc: "Limited access for wholesalers" },
    { key: "seller", label: "Seller Admin", desc: "Basic access for sellers" },
    { key: "customer", label: "Customer Admin", desc: "Manage customers and orders" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Admin Panel
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Select a role to continue
          </p>
        </div>

        <div className="space-y-4">
          {roles.map((role) => (
            <label
              key={role.key}
              className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedRole === role.key
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <input
                type="radio"
                name="role"
                value={role.key}
                checked={selectedRole === role.key}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="sr-only"
              />
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {role.label}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {role.desc}
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 ${
                  selectedRole === role.key
                    ? "border-blue-500 bg-blue-500"
                    : "border-gray-300 dark:border-gray-600"
                }`}>
                  {selectedRole === role.key && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                  )}
                </div>
              </div>
            </label>
          ))}
        </div>

        <button
          onClick={() => loginAs(selectedRole)}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}