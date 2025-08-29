import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", reports: 12 },
  { month: "Feb", reports: 18 },
  { month: "Mar", reports: 15 },
  { month: "Apr", reports: 22 },
  { month: "May", reports: 28 },
  { month: "Jun", reports: 25 },
];

export default function ActivityTrend() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="reports" stroke="#2563eb" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
}
