"use client";

export default function Docs() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">API Documentation</h1>
        <p className="text-gray-400 mt-2">
          PrimeTrade AI Tasks Backend API reference
        </p>
      </div>

      {/* Auth Section */}
      <section className="bg-gray-900 p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">🔐 Authentication</h2>

        <div className="space-y-2">
          <div className="flex justify-between bg-gray-800 p-3 rounded">
            <span className="text-green-400 font-mono">POST</span>
            <span>/auth/register</span>
          </div>

          <div className="flex justify-between bg-gray-800 p-3 rounded">
            <span className="text-green-400 font-mono">POST</span>
            <span>/auth/login</span>
          </div>
        </div>
      </section>

      {/* Tasks Section */}
      <section className="bg-gray-900 p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">📝 Tasks</h2>

        <div className="space-y-2">
          <div className="flex justify-between bg-gray-800 p-3 rounded">
            <span className="text-blue-400 font-mono">GET</span>
            <span>/tasks?page=1&limit=10</span>
          </div>

          <div className="flex justify-between bg-gray-800 p-3 rounded">
            <span className="text-green-400 font-mono">POST</span>
            <span>/tasks</span>
          </div>

          <div className="flex justify-between bg-gray-800 p-3 rounded">
            <span className="text-yellow-400 font-mono">PATCH</span>
            <span>/tasks/:id</span>
          </div>

          <div className="flex justify-between bg-gray-800 p-3 rounded">
            <span className="text-red-400 font-mono">DELETE</span>
            <span>/tasks/:id</span>
          </div>
        </div>
      </section>

      {/* Auth Header */}
      <section className="bg-gray-900 p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">🔑 Authorization</h2>

        <pre className="bg-black p-4 rounded text-green-400 text-sm overflow-x-auto">
{`Authorization: Bearer <token>`}
        </pre>
      </section>
      {/* Swagger UI Redirect */}
<section className="bg-gray-900 p-6 rounded-xl shadow border border-gray-800">
  <h2 className="text-xl font-semibold mb-2">📘 Swagger UI</h2>

  <p className="text-gray-400 mb-4 text-sm">
    Explore and test all API endpoints interactively using Swagger UI.
  </p>

  <a
    href="https://auth-primetrade-ai.onrender.com/docs" // 🔁 change when deployed
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-blue-600 hover:bg-blue-500 transition px-4 py-2 rounded-lg text-sm font-medium"
  >
    Open Swagger UI →
  </a>
</section>

      {/* Tech Stack */}
{/* Tech Stack */}
<section className="bg-gray-900 p-6 rounded-xl shadow">
  <h2 className="text-xl font-semibold mb-4">⚙️ Tech Stack</h2>

  <div className="flex flex-wrap gap-3">
    <span className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full text-sm">
      ⚡ <span>Next.js</span>
    </span>

    <span className="flex items-center gap-2 bg-blue-900/40 text-blue-300 px-4 py-2 rounded-full text-sm">
      🟦 <span>TypeScript</span>
    </span>

    <span className="flex items-center gap-2 bg-cyan-900/40 text-cyan-300 px-4 py-2 rounded-full text-sm">
      💨 <span>Tailwind CSS</span>
    </span>

    <span className="flex items-center gap-2 bg-purple-900/40 text-purple-300 px-4 py-2 rounded-full text-sm">
      🔗 <span>Axios</span>
    </span>
  </div>
</section>
    </div>
  );
}