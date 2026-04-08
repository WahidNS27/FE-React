import { useState } from "react";
import { createRole } from "../../services/roleService";

export default function RoleForm({ refresh }) {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createRole({ name });

    setName("");
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Role Name" />
      <button type="submit">Tambah Role</button>
    </form>
  );
}
