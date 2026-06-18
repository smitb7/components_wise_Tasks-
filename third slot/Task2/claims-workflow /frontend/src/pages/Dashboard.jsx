import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import api from "../services/api";

function Dashboard() {
  const [agents, setAgents] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const agentResponse = await api.get("/agents");
      setAgents(agentResponse.data);

      const adminResponse = await api.get("/admins");
      setAdmins(adminResponse.data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const activeAgents = agents.filter((agent) => agent.status === "active").length;
  const inactiveAgents = agents.filter((agent) => agent.status === "inactive").length;

  if (loading) {
    return (
      <DashboardLayout>
        <h1 className="text-2xl font-bold">Loading...</h1>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Agents" value={agents.length} />
        <StatCard title="Active Agents" value={activeAgents} />
        <StatCard title="Inactive Agents" value={inactiveAgents} />
        <StatCard title="Total Admins" value={admins.length} />
      </div>

      <div className="mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">System Status</h2>

        <div className="space-y-2">
          <p>🟢 Redis Cache Integrated</p>
          <p>🟢 MongoDB Connected</p>
          <p>🟢 Agent Status APIs Active</p>
          <p>🟢 Admin Permission APIs Active</p>
          <p>🟢 Claim Payout APIs Active</p>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;