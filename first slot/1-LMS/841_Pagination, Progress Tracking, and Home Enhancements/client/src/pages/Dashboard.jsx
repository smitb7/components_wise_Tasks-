import { useEffect, useState } from "react";
import API from "../api/axios";

const Dashboard = () => {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    API.get("/progress").then((res) => setProgress(res.data));
  }, []);

  const update = async (id, value) => {
    await API.post("/progress", { courseId: id, progress: value });

    setProgress((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">My Progress</h1>

      {[1, 2, 3].map((id) => (
        <div
          key={id}
          className="mb-6 p-4 border rounded-xl shadow-sm"
        >
          <h2 className="mb-2 font-semibold">
            Course {id}
          </h2>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-4 transition-all"
              style={{ width: `${progress[id] || 0}%` }}
            />
          </div>

          <p className="text-sm mt-2">
            {progress[id] || 0}% Completed
          </p>

          {/* Controls */}
          <div className="flex gap-2 mt-3">
            {[25, 50, 100].map((val) => (
              <button
                key={val}
                onClick={() => update(id, val)}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                {val}%
              </button>
            ))}
          </div>
        </div>
      ))}

    </div>
  );
};

export default Dashboard;