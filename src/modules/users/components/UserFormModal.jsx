import { useState, useEffect } from "react";
import Modal from "../../../components/ui/Modal";
import { PERMISSION_MATRIX } from "../../../permissions/permissionMatrix";
import { getRoleLabel } from "../../../utils/roleLabel";
import { useTenant } from "../../../providers/TenantProvider";

export default function UserFormModal({
  open,
  onClose,
  onSubmit,
  initialData,
}) {
  const { tenantConfig } = useTenant();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "SellerAdmin",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
        email: initialData.email,
        role: initialData.role,
      });
    } else {
      setForm({
        name: "",
        email: "",
        role: "SellerAdmin",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        initialData ? "Edit User" : "Create User"
      }
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <input
          name="name"
          placeholder="Full name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />

        <input
          name="email"
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          {Object.keys(PERMISSION_MATRIX).map(
            (role) => (
              <option key={role} value={role}>
                {getRoleLabel(role, tenantConfig)}
              </option>
            )
          )}
        </select>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="border px-3 py-1 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="border px-3 py-1 rounded bg-black text-white"
          >
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}
