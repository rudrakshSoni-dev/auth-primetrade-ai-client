import Link from "next/link";

export default function Footer() {
  return (
    <footer className="text-center p-4 text-gray-400 border-t border-gray-800 space-y-3">
      <p>Made with ❤️ by Rudraksh</p>

      <div className="flex justify-center gap-4 flex-wrap">
        {/* GitHub */}
        <Link
          href="https://github.com/rudrakshSoni-dev/auth-primetrade-ai"
          target="_blank"
          className="inline-flex items-center gap-2 px-3 py-1 bg-gray-800 rounded-full text-sm hover:bg-gray-700 hover:text-white transition"
        >
          🐙 GitHub
        </Link>

        {/* Swagger UI */}
        <Link
          href="https://auth-primetrade-ai.onrender.com/docs/" // 🔁 change in production
          target="_blank"
          className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/40 text-blue-300 rounded-full text-sm hover:bg-blue-800/60 hover:text-white transition"
        >
          📘 Swagger UI
        </Link>
      </div>
    </footer>
  );
}