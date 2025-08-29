import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import StarterGuide from "./pages/StarterGuide";
import Reports from "./pages/Reports";
import Compliance from "./pages/Compliance";
import CustomerTrust from "./pages/CustomerTrust";
import Suppliers from "./pages/Suppliers";
import Assets from "./pages/Assets";
import Integrations from "./pages/Integrations";

export default function App() {
  const menuItems = [
    { path: "/", label: "Home" },
    { path: "/starter-guide", label: "Starter Guide" },
    { path: "/reports", label: "Reports" },
    { path: "/compliance", label: "Compliance" },
    { path: "/customer-trust", label: "Customer Trust" },
    { path: "/suppliers", label: "Suppliers" },
    { path: "/assets", label: "Assets" },
    { path: "/integrations", label: "Integrations" },
  ];

  return (
    
      <div className="flex min-h-screen bg-sky-50 text-gray-800">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg p-6 flex flex-col">
          <h1 className="text-2xl font-bold text-sky-600 mb-8">DefendSphere</h1>
          <nav className="flex flex-col gap-3">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="px-4 py-2 rounded-lg hover:bg-sky-100 hover:text-sky-700 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/starter-guide" element={<StarterGuide />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/customer-trust" element={<CustomerTrust />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/assets" element={<Assets />} />
            <Route path="/integrations" element={<Integrations />} />
          </Routes>
        </main>
      </div>

  );
}
