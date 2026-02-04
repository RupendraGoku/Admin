import * as api from "../mocks/services/audit.api";
import { useAuth } from "../providers/AuthProvider";
import { createAuditEvent } from "../audit/types";

export function useAuditService() {
  const { user } = useAuth();

  const log = ({
    action,
    entity,
    entityId,
    before,
    after,
    status,
  }) => {
    if (!user) return;

    return api.logEvent(
      createAuditEvent({
        actor: {
          id: user.id,
          role: user.role,
        },
        action,
        entity,
        entityId,
        before,
        after,
        status,
      })
    );
  };

  const getLogs = (filters) =>
    api.fetchAuditLogs(filters);

  return { log, getLogs };
}
