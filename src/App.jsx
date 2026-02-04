import { AuthProvider } from "./providers/AuthProvider";
import { TenantProvider } from "./providers/TenantProvider";
import { UIProvider } from "./providers/UIProvider";
import AppRoutes from "./routes";

export default function App() {
  return (
    <AuthProvider>
      <TenantProvider>
        <UIProvider>
          <AppRoutes />
        </UIProvider>
      </TenantProvider>
    </AuthProvider>
  );
}
