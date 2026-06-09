import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import Order from "./pages/Order";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar */}
      <div className="flex gap-4 p-4 bg-gray-800 text-white">
        <Link to="/">Home</Link>
        <br />
        <Link to="/courses">Courses</Link>
        <br />
        <Link to="/dashboard">Dashboard</Link>
        <br />
        <Link to="/orders">Orders</Link>
        <br />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Order />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;