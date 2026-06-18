import {
    FaUsers,
    FaUserShield,
    FaMoneyCheckAlt,
    FaChartBar,
  } from "react-icons/fa";
  import { Link, useLocation } from "react-router-dom";
  
  function Sidebar() {
    const location = useLocation();
  
    const navItems = [
      {
        name: "Dashboard",
        path: "/",
        icon: <FaChartBar />,
      },
      {
        name: "Agents",
        path: "/agents",
        icon: <FaUsers />,
      },
      {
        name: "Admins",
        path: "/admins",
        icon: <FaUserShield />,
      },
      {
        name: "Claims",
        path: "/claims",
        icon: <FaMoneyCheckAlt />,
      },
      {
        name: "Performance",
        path: "/performance",
        icon: <FaChartBar />,
      },
    ];
  
    return (
      <div className="w-72 bg-gradient-to-b from-slate-950 to-slate-800 text-white min-h-screen p-6 shadow-xl">
        <h1 className="text-2xl font-bold mb-10">
          Agent Management
        </h1>
  
        <div className="space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                location.pathname === item.path
                  ? "bg-blue-600 shadow-lg"
                  : "hover:bg-slate-700"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    );
  }
  
  export default Sidebar;