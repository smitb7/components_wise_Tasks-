import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Admins() {
  const [admins, setAdmins] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    permissions: [],
  });

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const res = await api.get("/admins");
      setAdmins(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createAdmin = async (e) => {
    e.preventDefault();

    try {
      await api.post("/admins", formData);

      setFormData({
        name: "",
        role: "",
        permissions: [],
      });

      fetchAdmins();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteAdmin = async (id) => {
    try {
      await api.delete(`/admins/${id}`);
      fetchAdmins();
    } catch (error) {
      console.log(error);
    }
  };

  const handlePermissionChange = (permission) => {
    if (formData.permissions.includes(permission)) {
      setFormData({
        ...formData,
        permissions: formData.permissions.filter(
          (item) => item !== permission
        ),
      });
    } else {
      setFormData({
        ...formData,
        permissions: [
          ...formData.permissions,
          permission,
        ],
      });
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Admin Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <form
          onSubmit={createAdmin}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Admin Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            placeholder="Role"
            value={formData.role}
            onChange={(e) =>
              setFormData({
                ...formData,
                role: e.target.value,
              })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          <div className="grid md:grid-cols-3 gap-3">
            <label>
              <input
                type="checkbox"
                onChange={() =>
                  handlePermissionChange(
                    "manage_agent"
                  )
                }
              />

              <span className="ml-2">
                Manage Agents
              </span>
            </label>

            <label>
              <input
                type="checkbox"
                onChange={() =>
                  handlePermissionChange(
                    "approve_claim"
                  )
                }
              />

              <span className="ml-2">
                Approve Claims
              </span>
            </label>

            <label>
              <input
                type="checkbox"
                onChange={() =>
                  handlePermissionChange(
                    "view_reports"
                  )
                }
              />

              <span className="ml-2">
                View Reports
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            Create Admin
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Role
              </th>

              <th className="p-4 text-left">
                Permissions
              </th>

              <th className="p-4 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {admins.map((admin) => (
              <tr
                key={admin._id}
                className="border-t"
              >
                <td className="p-4">
                  {admin.name}
                </td>

                <td className="p-4">
                  {admin.role}
                </td>

                <td className="p-4">
                  {admin.permissions?.join(
                    ", "
                  )}
                </td>

                <td className="p-4">
                  <button
                    onClick={() =>
                      deleteAdmin(admin._id)
                    }
                    className="bg-red-600 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Admins;