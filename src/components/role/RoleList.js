import useRoles from "../../hooks/useRoles";

export default function RoleList() {
  const { roles } = useRoles();

  return (
    <div>
      <h3>Role List</h3>
      {roles.map((role) => (
        <div key={role.id}>
          <strong>{role.name}</strong>
          <ul>
            {role.users?.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
