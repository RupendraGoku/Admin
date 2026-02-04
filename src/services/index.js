import { useAuth } from "../providers/AuthProvider";
import { useTenant } from "../providers/TenantProvider";
import * as userApi from "../mocks/api/users.api";

export function useUserService() {
  const { user } = useAuth();
  const { tenant } = useTenant();

  // Defensive guards (important for first render)
  const permissions = user?.permissions || [];
  const tenantId = tenant?.id;

  return {
    getUsers: ({ page, limit, filters }) =>
      userApi.fetchUsers({
        permissions,
        tenantId,
        page,
        limit,
        filters,
      }),

    toggleStatus: (id) =>
      userApi.toggleUserStatus({
        permissions,
        tenantId,
        id,
      }),

    updateRole: ({ id, role }) =>
      userApi.updateUserRole({
        permissions,
        tenantId,
        id,
        role,
      }),

    resetPassword: (id) =>
      userApi.resetUserPassword({
        permissions,
        tenantId,
        id,
      }),
  };
}
