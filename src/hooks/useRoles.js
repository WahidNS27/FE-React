import { useEffect, useState } from "react";
import { getRoles } from "../services/roleService";

export default function useRoles() {
  const [roles, setRoles] = useState([]);

  const fetchRoles = async () => {
    const res = await getRoles();
    setRoles(res.data.data);
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  return { roles, fetchRoles };
}
