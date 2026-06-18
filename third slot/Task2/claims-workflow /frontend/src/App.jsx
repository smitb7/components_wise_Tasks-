import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import Admins from "./pages/Admins";
import Claims from "./pages/Claims";
import Performance from "./pages/Performance";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/admins" element={<Admins />} />
        <Route path="/claims" element={<Claims />} />
        <Route path="/performance" element={<Performance />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;