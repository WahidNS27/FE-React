import { useState } from "react";
import { createUser } from "../../services/userService";
import useRoles from "../../hooks/useRoles";

export default function UserForm({ refresh }) {
  const { roles } = useRoles();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role_id: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createUser(form);

    setForm({
      name: "",
      email: "",
      password: "",
      role_id: "",
    });

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

      <input placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

      <select value={form.role_id} onChange={(e) => setForm({ ...form, role_id: e.target.value })}>
        <option value="">Pilih Role</option>
        {roles.map((role) => (
          <option key={role.id} value={role.id}>
            {role.name}
          </option>
        ))}
      </select>

      <button type="submit">Tambah User</button>
    </form>
  );
}
