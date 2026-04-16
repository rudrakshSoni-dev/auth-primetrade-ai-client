"use client";

import { useState } from "react";
import API from "../lib/api";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleRegister = async () => {
    await API.post("/auth/register", {
      ...form,
      role: "USER",
    });

    router.push("/login");
  };

  return (
    <div className="space-y-4 max-w-md mx-auto mt-20">
      <h1 className="text-xl font-bold">Register</h1>

      <input
        placeholder="Email"
        className="w-full p-2 bg-gray-800 rounded"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-2 bg-gray-800 rounded"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button
        onClick={handleRegister}
        className="bg-green-500 w-full p-2 rounded"
      >
        Register
      </button>
    </div>
  );
}