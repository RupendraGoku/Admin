// src/modules/users/hooks/useUsers.js
import { useEffect, useState } from "react";
import { useUserService } from "../../../services";

export function useUsers() {
  const { getUsers, toggleStatus } = useUserService();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    setLoading(true);
    try {
      setUsers(await getUsers());
    } finally {
      setLoading(false);
    }
  };

  const toggleUser = async (id) => {
    await toggleStatus(id);
    await loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return { users, loading, toggleUser };
}
