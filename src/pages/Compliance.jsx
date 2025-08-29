import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

export default function Compliance() {
  const data = [
    { month: "Jan", compliance: 85 },
    { month: "Feb", compliance: 88 },
    { month: "Mar", compliance: 90 },
    { month: "Apr", compliance: 92 },
    { month: "May", compliance: 95 },
    { month: "Jun", compliance: 93 },
  ];

  return (
    <div className="p-6 bg-sky-50 min-h-screen">
      <h1 className="text-2xl font-bold text-sky-900 mb-6">Compliance Dashboard</h1>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-700">Overall Compliance</h2>
          <p className="text-4xl font-bold text-sky-600 mt-4">95%</p>
          <p className="text-gray-500 mt-2">+2% vs last month</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-700">Policies Checked</h2>
          <p className="text-4xl font-bold text-green-600 mt-4">124</p>
          <p className="text-gray-500 mt-2">Automated scans</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-700">Non-Compliant Issues</h2>
          <p className="text-4xl font-bold text-red-600 mt-4">8</p>
          <p className="text-gray-500 mt-2">Require immediate attention</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Compliance Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="compliance" stroke="#0284c7" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
