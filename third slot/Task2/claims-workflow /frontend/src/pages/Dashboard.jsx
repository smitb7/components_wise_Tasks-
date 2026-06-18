import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import api from "../services/api";

function Dashboard() {
  const [claims, setClaims] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [metrics, setMetrics] = useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [
        claimsRes,
        customersRes,
        logsRes,
        metricsRes,
      ] = await Promise.all([
        api.get("/claims"),
        api.get("/customers"),
        api.get("/logs"),
        api.get("/claims/metrics"),
      ]);

      setClaims(claimsRes.data);
      setCustomers(customersRes.data);
      setLogs(logsRes.data);
      setMetrics(metricsRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const approvedClaims =
    claims.filter(
      (claim) =>
        claim.status === "approved"
    ).length;

  const rejectedClaims =
    claims.filter(
      (claim) =>
        claim.status === "rejected"
    ).length;

  if (loading) {
    return (
      <DashboardLayout>
        <h1 className="text-2xl font-bold">
          Loading Dashboard...
        </h1>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">
        Claims Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Claims"
          value={claims.length}
        />

        <StatCard
          title="Approved Claims"
          value={approvedClaims}
        />

        <StatCard
          title="Rejected Claims"
          value={rejectedClaims}
        />

        <StatCard
          title="Customers"
          value={customers.length}
        />
      </div>

      <div className="mt-10 grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            System Status
          </h2>

          <div className="space-y-3">
            <p>
              🟢 MongoDB Connected
            </p>

            <p>
              🟢 Redis Cache Active
            </p>

            <p>
              🟢 Claim Workflow Active
            </p>

            <p>
              🟢 Logging Enabled
            </p>

            <p>
              🟢 Monitoring Enabled
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Recent Activity
          </h2>

          <div className="space-y-3">
            {logs
              .slice(0, 5)
              .map((log) => (
                <div
                  key={log._id}
                  className="border-b pb-2"
                >
                  <p className="font-medium">
                    {log.action}
                  </p>

                  <p className="text-sm text-gray-500">
                    {log.details}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="mt-10 bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-5">
          Aggregation Metrics
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {metrics.map((item) => (
            <div
              key={item._id}
              className="border rounded-lg p-4"
            >
              <h3 className="font-bold capitalize">
                {item._id}
              </h3>

              <p>
                Claims:
                {" "}
                {item.totalClaims}
              </p>

              <p>
                Amount:
                ₹
                {item.totalAmount}
              </p>

              <p>
                Avg:
                ₹
                {Math.round(
                  item.averageAmount
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;