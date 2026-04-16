"use client";

import Link from "next/link";
import { logout } from "../lib/auth";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-900 border-b border-gray-800">
      <Link href="/" className="text-xl font-bold">
        PrimeTrade AI Tasks
      </Link>

      <div className="flex gap-4 items-center">
        <Link href="/docs">Docs</Link>
        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </header>
  );
}