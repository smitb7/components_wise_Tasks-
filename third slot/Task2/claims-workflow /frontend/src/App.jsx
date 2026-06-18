import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Claims from "./pages/Claims";
import Customers from "./pages/Customers";
import Logs from "./pages/Logs";
import Performance from "./pages/Performance";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/claims" element={<Claims />} />

        <Route path="/customers" element={<Customers />} />

        <Route path="/logs" element={<Logs />} />

        <Route
          path="/performance"
          element={<Performance />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;