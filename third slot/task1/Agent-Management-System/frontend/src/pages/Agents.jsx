import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Agents() {
  const [agents, setAgents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const res = await api.get("/agents");
      setAgents(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createAgent = async (e) => {
    e.preventDefault();

    try {
      await api.post("/agents", formData);

      setFormData({
        name: "",
        email: "",
      });

      fetchAgents();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    try {
      await api.put(`/agents/status/${id}`, {
        status:
          currentStatus === "active"
            ? "inactive"
            : "active",
      });

      fetchAgents();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteAgent = async (id) => {
    try {
      await api.delete(`/agents/${id}`);

      fetchAgents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Agents Management
      </h1>

      {/* Add Agent Form */}

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <form
          onSubmit={createAgent}
          className="grid md:grid-cols-3 gap-4"
        >
          <input
            type="text"
            placeholder="Agent Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="email"
            placeholder="Agent Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            className="border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg px-4 py-3"
          >
            Add Agent
          </button>
        </form>
      </div>

      {/* Agents Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {agents.map((agent) => (
              <tr
                key={agent._id}
                className="border-t"
              >
                <td className="p-4">
                  {agent.name}
                </td>

                <td className="p-4">
                  {agent.email}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-white ${
                      agent.status === "active"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {agent.status}
                  </span>
                </td>

                <td className="p-4 flex gap-3">
                  <button
                    onClick={() =>
                      toggleStatus(
                        agent._id,
                        agent.status
                      )
                    }
                    className="bg-yellow-500 text-white px-3 py-2 rounded"
                  >
                    Toggle Status
                  </button>

                  <button
                    onClick={() =>
                      deleteAgent(agent._id)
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

export default Agents;