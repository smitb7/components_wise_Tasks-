import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function Logs() {
  const [logs, setLogs] =
    useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res =
        await api.get("/logs");

      setLogs(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Monitoring Logs
      </h1>

      <div className="space-y-4">
        {logs.map((log) => (
          <div
            key={log._id}
            className="bg-white shadow rounded-xl p-4"
          >
            <h3 className="font-bold">
              {log.action}
            </h3>

            <p>{log.details}</p>

            <p className="text-sm text-gray-500">
              {new Date(
                log.createdAt
              ).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default Logs;