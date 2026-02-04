import { useMemo } from "react";
import { useAuth } from "../providers/AuthProvider";
import { PERMISSION_MATRIX } from "./permissionMatrix";

export function useCan() {
  const { user } = useAuth();

  const permissions = useMemo(() => {
    if (!user) return [];

    if (user.role === "SuperAdmin") return ["*"];

    return PERMISSION_MATRIX[user.role] || [];
  }, [user]);

  const can = (permission) => {
    if (permissions.includes("*")) return true;
    return permissions.includes(permission);
  };

  return { can };
}
