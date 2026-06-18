import {
  FaChartLine,
  FaFileInvoiceDollar,
  FaUsers,
  FaServer,
  FaClipboardList,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-72 bg-slate-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10">
        Claims System
      </h1>

      <div className="space-y-5">
        <Link
          to="/"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <FaChartLine />
          Dashboard
        </Link>

        <Link
          to="/claims"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <FaFileInvoiceDollar />
          Claims Workflow
        </Link>

        <Link
          to="/customers"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <FaUsers />
          Customers
        </Link>

        <Link
          to="/logs"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <FaClipboardList />
          Monitoring Logs
        </Link>

        <Link
          to="/performance"
          className="flex items-center gap-3 hover:text-blue-400"
        >
          <FaServer />
          Performance
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;