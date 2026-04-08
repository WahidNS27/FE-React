import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";

export default function useUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, fetchUsers };
}
