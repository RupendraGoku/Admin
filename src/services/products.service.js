import * as api from "../mocks/services/products.api";
import { useAuth } from "../providers/AuthProvider";
import { useTenant } from "../providers/TenantProvider";

export function useProductService() {
  const { user } = useAuth();
  const { tenant } = useTenant();

  const context = {
    permissions: user.permissions,
    tenantId: tenant.id,
  };

  return {
    getProducts: (filters) =>
      api.fetchProducts({ ...context, filters }),
  };
}
