import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

export default function Home() {
  const threatData = [
    { day: "Mon", threats: 20 },
    { day: "Tue", threats: 40 },
    { day: "Wed", threats: 35 },
    { day: "Thu", threats: 60 },
    { day: "Fri", threats: 45 },
    { day: "Sat", threats: 80 },
    { day: "Sun", threats: 50 },
  ];

  const pieData = [
    { name: "Critical", value: 25 },
    { name: "High", value: 40 },
    { name: "Medium", value: 20 },
    { name: "Low", value: 15 },
  ];
  const pieColors = ["#dc2626", "#f97316", "#eab308", "#22c55e"];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800">Threats Today</h2>
          <p className="text-5xl font-bold text-red-600 mt-4">125</p>
          <p className="text-gray-500 mt-2">+15% vs yesterday</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800">Active Sensors</h2>
          <p className="text-5xl font-bold text-green-600 mt-4">38</p>
          <p className="text-gray-500 mt-2">All systems operational</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800">Response Time</h2>
          <p className="text-5xl font-bold text-indigo-600 mt-4">2.5s</p>
          <p className="text-gray-500 mt-2">Average response</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Threats per Day</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={threatData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="threats" stroke="#6366f1" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Threat Severity</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
