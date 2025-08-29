import { Card, CardContent } from "../components/Card";

export default function Integrations() {
  const integrations = [
    { name: "Slack", status: "Connected", description: "Security alerts in Slack" },
    { name: "Jira", status: "Connected", description: "Auto-create incidents" },
    { name: "AWS", status: "Pending", description: "Cloud security sync" },
    { name: "Azure", status: "Not Connected", description: "Integration disabled" },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-900">Integrations</h1>
      <p className="text-gray-600">Manage external tools and platform connections.</p>

      <div className="grid md:grid-cols-2 gap-6">
        {integrations.map((item, idx) => (
          <Card key={idx} className="rounded-2xl shadow-lg border border-gray-200">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-blue-800">{item.name}</h2>
              <p className="text-gray-500 mb-2">{item.description}</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm ${
                  item.status === "Connected"
                    ? "bg-green-100 text-green-700"
                    : item.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {item.status}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
