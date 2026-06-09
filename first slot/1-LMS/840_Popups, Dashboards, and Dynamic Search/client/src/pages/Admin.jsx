import { useEffect, useState } from "react";
import API from "../api/axios";

const Admin = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="p-5">
      <h1>Students</h1>

      {users.map((u) => (
        <div key={u.id} className="border p-2 mb-2">
          {u.name} - {u.email}
        </div>
      ))}
    </div>
  );
};

export default Admin;