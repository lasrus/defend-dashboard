import { useState } from "react";

export default function App() {
  const [tab, setTab] = useState("home");

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 p-4">
        <h1 className="text-2xl font-bold mb-6 text-indigo-400">DefendSphere</h1>
        {["home","starter","reports","compliance","trust","suppliers","assets","integrations"].map(item => (
          <button key={item} onClick={()=>setTab(item)}
            className="block w-full text-left py-2 px-3 rounded hover:bg-indigo-600">
            {item}
          </button>
        ))}
      </aside>
      <main className="flex-1 p-6">
        <h2 className="text-xl font-bold capitalize">{tab}</h2>
        <div className="mt-4 bg-white text-black p-4 rounded shadow">
          <p>Content for {tab} will go here.</p>
        </div>
      </main>
    </div>
  );
}